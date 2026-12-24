"use client";

import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ChangeEvent, type FocusEvent } from "react";
import { seiteVorDemFormular } from "@/components/anfrage/herkunft";
import { RUHE, beobachteStand, dieseAdresse, hatEingaben, liesStand, merkeEingabe, setzeStand, vergissStand, type Stand } from "@/components/anfrage/stand";
import type { Fehler } from "@/lib/anfrage/pruefen";

const ZIEL = "/api/lead";
const DANKESEITE = "/kontakt/danke";
const NICHT_GESENDET = "Das hat gerade nicht geklappt. Ihre Eingaben sind noch da. Bitte versuchen Sie es noch einmal.";
const ZU_VIELE = "Das waren viele Versuche in kurzer Zeit. Bitte warten Sie ein paar Minuten.";
const ZU_GROSS = "Die Dateien sind zusammen zu groß. Bitte entfernen Sie einige. Sie können uns Fotos auch später per WhatsApp senden.";
/** So lange darf das Senden dauern. Fünf Fotos brauchen in einem schwachen Netz schon mal eine Minute. */
const ZEITGRENZE_MS = 3 * 60_000;

/**
 * Angefangene Formulare. Wer kurz auf eine andere Seite geht, findet seine Eingaben wieder.
 * Steht nur im Arbeitsspeicher dieses Tabs, nie auf dem Gerät. Nach dem Absenden und nach dem Neuladen ist es weg.
 */
export type Werte = Readonly<Record<string, readonly string[] | undefined>>;
const angefangen = new Map<string, { seit: number; werte: Werte }>();
const LEER: Werte = {};
/** Formulare, die gerade auf der Seite stehen. Nach einem Seitenwechsel ist es ein anderes als beim Absenden. */
const offen = new Map<string, HTMLFormElement>();
/** Das Senden ist gescheitert, als eine andere Seite offen war. Das Formular holt den Besucher zurück. */
const zurueckgeholt = new Set<string>();
/**
 * Das Senden ist gescheitert, aber die Meldung hat noch niemand gesehen. Vielleicht lädt schon eine andere Seite oder das Menü ist offen.
 * Verschwindet das Formular, geht es von dort zurück zur Meldung. Sonst hält jemand seine Nachricht für angekommen.
 */
const ungesehen = new Map<string, () => void>();

function werteAus(form: HTMLFormElement): Werte {
  const werte: Record<string, string[]> = {};
  for (const [name, wert] of new FormData(form)) {
    if (typeof wert === "string") (werte[name] ??= []).push(wert);
  }
  return werte;
}

/** Steht in einem Feld etwas anderes als am Anfang? Dateien zählen nicht, sie liegen in der Ablage. */
function istAusgefuellt(form: HTMLFormElement): boolean {
  return [...form.elements].some((feld) => {
    if (feld instanceof HTMLSelectElement) return [...feld.options].some((o) => o.selected !== o.defaultSelected);
    if (feld instanceof HTMLTextAreaElement) return feld.value !== feld.defaultValue;
    return feld instanceof HTMLInputElement && feld.type !== "file" && (feld.checked !== feld.defaultChecked || feld.value !== feld.defaultValue);
  });
}

const nichts = () => () => {};

/** `true`, sobald JavaScript läuft. Vorher und ohne JavaScript arbeitet das Formular als einfache Seite. */
export function useBereit(): boolean {
  return useSyncExternalStore(
    nichts,
    () => true,
    () => false,
  );
}

/** Springt in das erste sichtbare Feld mit einem Fehler. Frage und Meldung kommen mit ins Bild. */
export function springeZumFehler(form: HTMLFormElement | null): boolean {
  for (const text of form?.querySelectorAll<HTMLElement>(".feld__fehler") ?? []) {
    const kasten = text.offsetParent && text.closest<HTMLElement>(".feld");
    const feld = kasten && kasten.querySelector<HTMLElement>("input, select, textarea");
    if (!feld) continue;
    feld.focus({ preventScroll: true });
    // Passt eine lange Auswahl nicht ins Bild, zählt ihr Anfang. Dort stehen Frage und Meldung.
    kasten.scrollIntoView({ block: kasten.offsetHeight > window.innerHeight / 2 ? "start" : "nearest" });
    return true;
  }
  return false;
}

/** Rollt zur Meldung beim Knopf, wenn das Senden gescheitert ist. */
export function zeigeMeldung(form: HTMLFormElement | null) {
  form?.querySelector(".formular__meldung")?.scrollIntoView({ block: "center" });
}

/** Platz für den festen Kopf und die feste Leiste am Handy. */
const LEISTE_PX = 96;

/** Bis das Senden scheitert, vergehen ein paar Sekunden. Wer inzwischen weitergelesen hat, sähe die Meldung sonst nicht. */
function holeMeldungInsBild(form: HTMLFormElement) {
  requestAnimationFrame(() => {
    const lage = form.querySelector(".formular__meldung")?.getBoundingClientRect();
    if (lage && (lage.top < LEISTE_PX || lage.bottom > window.innerHeight - LEISTE_PX)) zeigeMeldung(form);
  });
}

/** Steht die Meldung oder ein Fehler am Feld frei im Bild? Das offene Menü verdeckt sie. */
function stehtFrei(form: HTMLFormElement): boolean {
  const text = [...form.querySelectorAll<HTMLElement>(".formular__meldung, .feld__fehler")].find((t) => t.offsetParent);
  if (!text) return false;
  const lage = text.getBoundingClientRect();
  return text.contains(document.elementFromPoint(lage.left + lage.width / 2, lage.top + lage.height / 2));
}

/** Wer die Meldung im Bild hatte und danach tippt, klickt oder „Zurück“ drückt, hat sie gesehen und darf gehen. */
function bisGesehen(id: string, form: HTMLFormElement, zurueckholen: () => void) {
  const arten = ["pointerdown", "click", "keydown", "popstate"];
  const gesehen = () => {
    if (ungesehen.get(id) === zurueckholen) ungesehen.delete(id);
    arten.forEach((art) => window.removeEventListener(art, gesehen, true));
  };
  ungesehen.set(id, zurueckholen);
  const uhr = setInterval(() => {
    const nochOffen = ungesehen.get(id) === zurueckholen;
    if (nochOffen && !stehtFrei(form)) return;
    clearInterval(uhr);
    if (nochOffen) arten.forEach((art) => window.addEventListener(art, gesehen, true));
  }, 200);
}

/** Ein Link, ein Schritt im anderen Formular oder die Zurück-Taste bricht den Wechsel zur Dankeseite ab. Dann noch einmal dorthin, bis sie da ist. */
function bisZurDankeseite(zumDank: () => void) {
  const nochmal = (e: Event) => {
    if (e.type === "popstate" || (e.target instanceof Element && e.target.closest("a, form"))) zumDank();
  };
  window.addEventListener("popstate", nochmal);
  window.addEventListener("click", nochmal);
  const uhr = setInterval(() => {
    if (window.location.pathname !== DANKESEITE) return;
    clearInterval(uhr);
    window.removeEventListener("popstate", nochmal);
    window.removeEventListener("click", nochmal);
  }, 100);
}

type Antwort = { ok: true; ziel: string } | { ok: false; meldung: string; fehler?: Fehler };

/** Schickt die Daten ab. Gibt `null` zurück, wenn keine Verbindung da ist oder die Antwort nicht lesbar ist. */
async function schicke(fd: FormData): Promise<Antwort | null> {
  try {
    const r = await fetch(ZIEL, { method: "POST", body: fd, headers: { Accept: "application/json" }, signal: AbortSignal.timeout?.(ZEITGRENZE_MS) });
    // Diese beiden kann auch der Server davor schicken. Dann steht keine lesbare Antwort darin.
    if (r.status === 429) return { ok: false, meldung: ZU_VIELE };
    if (r.status === 413) return { ok: false, meldung: ZU_GROSS, fehler: { dateien: ZU_GROSS } };
    return (await r.json()) as Antwort;
  } catch {
    return null;
  }
}

/** Der Browser fragt nach, bevor jemand mitten im Senden den Tab schließt. */
const nichtSchliessen = (e: BeforeUnloadEvent) => e.preventDefault();

type Optionen = {
  /** Eindeutiger Name. Unter ihm bleiben die Eingaben beim Seitenwechsel erhalten. */
  id: string;
  pruefe: (fd: FormData) => { fehler: Fehler };
  /** Ergänzt die Daten vor dem Senden, zum Beispiel um verkleinerte Fotos. Gibt einen Hinweis zurück, wenn etwas fehlt. */
  ergaenze?: (fd: FormData) => Promise<string>;
  /** Die Nachricht ist angekommen. */
  onGesendet?: () => void;
};

/** Prüfen, Senden und Fehler anzeigen. Gemeinsam für Anfrage, Rückruf und Bewerbung. */
export function useFormular({ id, pruefe, ergaenze, onGesendet }: Optionen) {
  const router = useRouter();
  const bereit = useBereit();
  const formRef = useRef<HTMLFormElement>(null);
  const seit = useRef(0);
  const springen = useRef(false);
  const [werte] = useState<Werte>(() => angefangen.get(id)?.werte ?? LEER);
  const [fehler, setFehler] = useState<Fehler>({});
  const { sendet, meldung, angekommen } = useSyncExternalStore(
    beobachteStand,
    () => liesStand(id),
    () => RUHE,
  );

  // Im langsamen Netz füllt jemand Felder aus, bevor das Skript da ist. Nach „Zurück“ setzt auch der Browser alte Eingaben wieder ein.
  useLayoutEffect(() => {
    if (formRef.current && istAusgefuellt(formRef.current)) merkeEingabe(id);
  }, [id]);

  // Beim Verlassen der Seite merken, was schon eingetragen ist. Ist die Nachricht angekommen, beginnt das Formular von vorn.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    offen.set(id, form);
    seit.current = angefangen.get(id)?.seit ?? performance.now();
    return () => {
      if (offen.get(id) === form) offen.delete(id);
      if (hatEingaben(id) && !liesStand(id).angekommen) {
        angefangen.set(id, { seit: seit.current, werte: werteAus(form) });
      } else {
        angefangen.delete(id);
        vergissStand(id);
      }
      // Einen Augenblick später: Bei der Zurück-Taste wechselt Next.js die Seite, bevor bisGesehen() davon erfährt.
      setTimeout(() => {
        const zurueckholen = ungesehen.get(id);
        ungesehen.delete(id);
        zurueckholen?.();
      });
    };
  }, [id]);

  // Von einer anderen Seite zurückgeholt: gleich die Meldung zeigen.
  useEffect(() => {
    const bild = requestAnimationFrame(() => {
      if (zurueckgeholt.delete(id)) zeigeMeldung(formRef.current);
    });
    return () => cancelAnimationFrame(bild);
  }, [id]);

  // Nach einer Prüfung mit Fehlern: ins erste falsche Feld springen.
  useEffect(() => {
    if (!springen.current) return;
    springen.current = false;
    springeZumFehler(formRef.current);
  }, [fehler]);

  function zeige(neu: Fehler) {
    springen.current = true;
    setFehler(neu);
  }

  function pruefeFeld(name: string) {
    if (!formRef.current) return;
    const text = pruefe(new FormData(formRef.current)).fehler[name];
    if (text) setFehler((alt) => ({ ...alt, [name]: text }));
    else vergiss(name);
  }

  function vergiss(...namen: string[]) {
    setFehler((alt) => (namen.some((n) => n in alt) ? Object.fromEntries(Object.entries(alt).filter(([n]) => !namen.includes(n))) : alt));
  }

  /**
   * Beim Verlassen prüfen, aber nie ein leeres Feld anmeckern. Das kommt erst beim Absenden.
   * Auswahlfelder zählen als leer: Wer mit der Tastatur nur hindurchgeht, hat noch nichts falsch gemacht.
   * Führt der Klick auf einen Knopf, prüft der Knopf selbst. Sonst verrutscht er durch die Meldung und der Klick geht ins Leere.
   */
  function onBlur(e: FocusEvent<HTMLFormElement>) {
    if (e.relatedTarget instanceof HTMLButtonElement) return;
    const feld = e.target as unknown as HTMLInputElement;
    if (feld.name && !["file", "checkbox", "radio"].includes(feld.type) && (feld.value.trim() || fehler[feld.name])) pruefeFeld(feld.name);
  }

  /** Scheitert das Senden im Funkloch, findet jemand auf einer anderen Seite so auch ohne Netz hierher zurück. */
  function ladeVorab() {
    router.prefetch(dieseAdresse());
  }

  /** Ein Fehler verschwindet, sobald die Eingabe stimmt. */
  function onChange(e: ChangeEvent<HTMLFormElement>) {
    const feld = e.target as unknown as HTMLInputElement;
    if (!hatEingaben(id)) ladeVorab();
    merkeEingabe(id);
    if (fehler[feld.name] && feld.type !== "file") pruefeFeld(feld.name);
  }

  /** Sendet das Formular. Gibt Fehler zurück, die jemand berichtigen kann, sonst `null`. */
  async function sende(): Promise<Fehler | null> {
    if (liesStand(id).sendet || !formRef.current) return null;
    const fd = new FormData(formRef.current);
    const falsch = pruefe(fd).fehler;
    if (Object.keys(falsch).length) {
      zeige(falsch);
      return falsch;
    }
    fd.set("dauer", String(Math.round(performance.now() - seit.current)));
    fd.set("seite", seiteVorDemFormular());
    const hier = dieseAdresse();
    merkeEingabe(id);
    ungesehen.delete(id);
    setzeStand(id, { sendet: true, meldung: "" });
    // Nach fünf Minuten holt Next.js die Seite neu. Sonst kostet das nichts.
    ladeVorab();
    window.addEventListener("beforeunload", nichtSchliessen);
    const hinweis = await ergaenze?.(fd);
    const antwort: Antwort | null = hinweis ? { ok: false, meldung: hinweis } : await schicke(fd);
    window.removeEventListener("beforeunload", nichtSchliessen);

    if (antwort?.ok) {
      angefangen.delete(id);
      vergissStand(id);
      onGesendet?.();
      // Steht noch ein Formular da, bleibt es gesperrt, bis die Dankeseite kommt.
      if (offen.has(id)) setzeStand(id, { sendet: true, meldung: "", angekommen: true });
      router.push(antwort.ziel);
      bisZurDankeseite(() => router.replace(antwort.ziel));
      return null;
    }

    const gescheitert: Stand = { sendet: false, meldung: antwort?.meldung || NICHT_GESENDET };
    /** Wer auf einer anderen Seite ist, muss es erfahren. Sonst hält er seine Nachricht für angekommen. */
    const zurueckholen = () => {
      setzeStand(id, gescheitert);
      zurueckgeholt.add(id);
      router.push(hier);
    };
    const form = offen.get(id);
    if (!form) {
      zurueckholen();
      return null;
    }
    bisGesehen(id, form, zurueckholen);
    // Fehler an einzelnen Feldern kann nur das Formular zeigen, das sie abgeschickt hat.
    const falsche = formRef.current ? antwort?.fehler : undefined;
    if (falsche && Object.keys(falsche).length) {
      setzeStand(id, RUHE);
      zeige(falsche);
      return falsche;
    }
    setzeStand(id, gescheitert);
    holeMeldungInsBild(form);
    return null;
  }

  return {
    bereit,
    formRef,
    werte,
    fehler,
    sendet,
    meldung,
    sende,
    zeige,
    vergiss,
    setFehler,
    /** Für FormularKontext. */
    kontext: { id, fehler, werte, vergiss },
    /** Für das form-Element. Ohne JavaScript gehen die Daten direkt an den Server. Ist die Nachricht angekommen, nimmt es nichts mehr an. */
    attribute: { action: ZIEL, method: "post", encType: "multipart/form-data", noValidate: bereit, inert: angekommen, onBlur, onChange } as const,
  };
}
