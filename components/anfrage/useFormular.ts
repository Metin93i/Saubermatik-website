"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent, type FocusEvent } from "react";
import type { Fehler } from "@/lib/anfrage/pruefen";

const ZIEL = "/api/lead";
const NICHT_GESENDET = "Das hat gerade nicht geklappt. Ihre Eingaben sind noch da. Bitte versuchen Sie es noch einmal oder rufen Sie uns an:";

const nichts = () => () => {};

/** `true`, sobald JavaScript läuft. Vorher und ohne JavaScript arbeitet das Formular als einfache Seite. */
export function useBereit(): boolean {
  return useSyncExternalStore(
    nichts,
    () => true,
    () => false,
  );
}

type Antwort = { ok: true; ziel: string } | { ok: false; meldung: string; fehler?: Fehler };

/**
 * Prüfen, Senden und Fehler anzeigen. Gemeinsam für Anfrage, Rückruf und Bewerbung.
 * `ergaenze` darf die Daten vor dem Senden ändern, zum Beispiel verkleinerte Fotos einsetzen.
 */
export function useFormular(pruefe: (fd: FormData) => { fehler: Fehler }, ergaenze?: (fd: FormData) => void) {
  const router = useRouter();
  const bereit = useBereit();
  const formRef = useRef<HTMLFormElement>(null);
  const geoeffnet = useRef(0);
  const springen = useRef(false);
  const [fehler, setFehler] = useState<Fehler>({});
  const [sendet, setSendet] = useState(false);
  const [meldung, setMeldung] = useState("");

  useEffect(() => {
    geoeffnet.current = performance.now();
  }, []);

  // Nach einer Prüfung mit Fehlern: ins erste falsche Feld springen.
  useEffect(() => {
    if (!springen.current || !formRef.current) return;
    springen.current = false;
    for (const feld of formRef.current.querySelectorAll<HTMLElement>("input, select, textarea")) {
      if (fehler[feld.getAttribute("name") ?? ""]) {
        feld.focus();
        return;
      }
    }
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
    setFehler((alt) => Object.fromEntries(Object.entries(alt).filter(([n]) => !namen.includes(n))));
  }

  /** Beim Verlassen prüfen, aber nie ein leeres Feld anmeckern. Das kommt erst beim Absenden. */
  function onBlur(e: FocusEvent<HTMLFormElement>) {
    const feld = e.target as unknown as HTMLInputElement;
    if (feld.name && feld.type !== "file" && (feld.value.trim() || fehler[feld.name])) pruefeFeld(feld.name);
  }

  /** Ein Fehler verschwindet, sobald die Eingabe stimmt. */
  function onChange(e: ChangeEvent<HTMLFormElement>) {
    const feld = e.target as unknown as HTMLInputElement;
    if (fehler[feld.name] && feld.type !== "file") pruefeFeld(feld.name);
  }

  /** Sendet das Formular. Gibt Fehler vom Server zurück, sonst `null`. */
  async function sende(): Promise<Fehler | null> {
    if (sendet || !formRef.current) return null;
    const fd = new FormData(formRef.current);
    const neu = pruefe(fd).fehler;
    if (Object.keys(neu).length) {
      zeige(neu);
      return neu;
    }
    fd.set("dauer", String(Math.round(performance.now() - geoeffnet.current)));
    ergaenze?.(fd);
    setSendet(true);
    setMeldung("");
    let antwort: Antwort | null = null;
    try {
      const r = await fetch(ZIEL, { method: "POST", body: fd, headers: { Accept: "application/json" } });
      antwort = (await r.json()) as Antwort;
    } catch {
      // Keine Verbindung oder keine lesbare Antwort. Die Meldung unten sagt, was zu tun ist.
    }
    if (antwort?.ok) {
      router.push(antwort.ziel);
      return null;
    }
    setSendet(false);
    if (antwort?.fehler && Object.keys(antwort.fehler).length) {
      zeige(antwort.fehler);
      return antwort.fehler;
    }
    setMeldung(NICHT_GESENDET);
    return null;
  }

  return {
    bereit,
    formRef,
    fehler,
    sendet,
    meldung,
    sende,
    zeige,
    vergiss,
    setFehler,
    /** Für das form-Element. Ohne JavaScript gehen die Daten direkt an den Server. */
    attribute: { action: ZIEL, method: "post", encType: "multipart/form-data", noValidate: bereit, onBlur, onChange } as const,
  };
}
