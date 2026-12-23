"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent, type FocusEvent } from "react";
import { seiteVorDemFormular } from "@/components/anfrage/herkunft";
import type { Fehler } from "@/lib/anfrage/pruefen";

const ZIEL = "/api/lead";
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
/** In diesen Formularen steht etwas, das noch nicht angekommen ist. */
const beruehrt = new Set<string>();

/** Stand des Sendens. Er steht neben den Formularen, damit er einen Seitenwechsel übersteht. */
type Stand = Readonly<{ sendet: boolean; meldung: string }>;
const RUHE: Stand = { sendet: false, meldung: "" };
const staende = new Map<string, Stand>();
const hoerer = new Set<() => void>();

function setzeStand(id: string, stand: Stand) {
  staende.set(id, stand);
  hoerer.forEach((h) => h());
}

function beobachteStand(h: () => void) {
  hoerer.add(h);
  return () => {
    hoerer.delete(h);
  };
}

function werteAus(form: HTMLFormElement): Werte {
  const werte: Record<string, string[]> = {};
  for (const [name, wert] of new FormData(form)) {
    if (typeof wert === "string") (werte[name] ??= []).push(wert);
  }
  return werte;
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
  const { sendet, meldung } = useSyncExternalStore(
    beobachteStand,
    () => staende.get(id) ?? RUHE,
    () => RUHE,
  );

  // Beim Verlassen der Seite merken, was schon eingetragen ist.
  useEffect(() => {
    const form = formRef.current;
    seit.current = angefangen.get(id)?.seit ?? performance.now();
    return () => {
      if (form && beruehrt.has(id)) {
        angefangen.set(id, { seit: seit.current, werte: werteAus(form) });
      } else {
        angefangen.delete(id);
        staende.delete(id);
      }
    };
  }, [id]);

  // Das Senden ist gescheitert, während eine andere Seite offen war. Dann gleich die Meldung zeigen.
  useEffect(() => {
    if (!staende.get(id)?.meldung) return;
    const bild = requestAnimationFrame(() => formRef.current?.querySelector(".formular__meldung")?.scrollIntoView({ block: "center" }));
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

  /** Ein Fehler verschwindet, sobald die Eingabe stimmt. */
  function onChange(e: ChangeEvent<HTMLFormElement>) {
    const feld = e.target as unknown as HTMLInputElement;
    beruehrt.add(id);
    if (fehler[feld.name] && feld.type !== "file") pruefeFeld(feld.name);
  }

  /** Sendet das Formular. Gibt Fehler zurück, die jemand berichtigen kann, sonst `null`. */
  async function sende(): Promise<Fehler | null> {
    if (sendet || !formRef.current) return null;
    const fd = new FormData(formRef.current);
    const falsch = pruefe(fd).fehler;
    if (Object.keys(falsch).length) {
      zeige(falsch);
      return falsch;
    }
    fd.set("dauer", String(Math.round(performance.now() - seit.current)));
    fd.set("seite", seiteVorDemFormular());
    const hier = window.location.href.slice(window.location.origin.length);
    beruehrt.add(id);
    setzeStand(id, { sendet: true, meldung: "" });
    window.addEventListener("beforeunload", nichtSchliessen);
    const hinweis = await ergaenze?.(fd);
    const antwort: Antwort | null = hinweis ? { ok: false, meldung: hinweis } : await schicke(fd);
    window.removeEventListener("beforeunload", nichtSchliessen);
    const nochDa = Boolean(formRef.current);

    if (antwort?.ok) {
      beruehrt.delete(id);
      angefangen.delete(id);
      onGesendet?.();
      // Steht das Formular noch da, bleibt der Knopf gesperrt, bis die Dankeseite kommt.
      if (!nochDa) setzeStand(id, RUHE);
      router.push(antwort.ziel);
      return null;
    }
    const falsche = nochDa ? antwort?.fehler : undefined;
    if (falsche && Object.keys(falsche).length) {
      setzeStand(id, RUHE);
      zeige(falsche);
      return falsche;
    }
    setzeStand(id, { sendet: false, meldung: antwort?.meldung || NICHT_GESENDET });
    // Wer inzwischen auf einer anderen Seite ist, muss es erfahren. Sonst hält er seine Anfrage für angekommen.
    if (!nochDa) router.push(hier);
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
    /** Für das form-Element. Ohne JavaScript gehen die Daten direkt an den Server. */
    attribute: { action: ZIEL, method: "post", encType: "multipart/form-data", noValidate: bereit, onBlur, onChange } as const,
  };
}
