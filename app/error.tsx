"use client";

import { useEffect } from "react";
import { hatEingaben } from "@/components/anfrage/stand";
import { getBusinessPhone } from "@/lib/phone";

/** Eine Datei der Seite kam nicht an, zum Beispiel im Funkloch oder weil es auf dem Server gerade eine neue Version gibt. */
const istLadefehler = (error: unknown) => error instanceof Error && error.name === "ChunkLoadError";

/** Wurde die Seite schon neu geladen? Dann nicht noch einmal von selbst, sonst entsteht eine Schleife. */
function schonNeuGeladen(): boolean {
  const [aufruf] = performance.getEntriesByType("navigation");
  return aufruf instanceof PerformanceNavigationTiming && aufruf.type === "reload";
}

const neuLaden = () => window.location.reload();

/**
 * Erscheint, wenn eine Seite im Browser nicht laden kann. Kopf und Fuß bleiben stehen.
 * Next.js merkt sich eine fehlende Datei. Erst das Neuladen der Seite holt sie wieder, `retry()` reicht nicht.
 */
export default function Fehlerseite({ error }: { error: unknown }) {
  const phone = getBusinessPhone();

  useEffect(() => {
    // Wer eine Anfrage angefangen hat, lädt nur mit dem Knopf neu. Sonst wären die Eingaben ungefragt weg.
    if (!istLadefehler(error) || schonNeuGeladen() || hatEingaben()) return;
    const ende = new AbortController();
    const { signal } = ende;
    // Erst fragen, ob der Server antwortet. Im Funkloch stünde hier sonst die Fehlerseite des Browsers, ohne Telefonnummer.
    const versuche = () =>
      fetch(window.location.href, { method: "HEAD", cache: "no-store", signal }).then(
        (antwort) => {
          if (antwort.ok && !signal.aborted) neuLaden();
        },
        () => undefined,
      );
    void versuche();
    window.addEventListener("online", versuche, { signal });
    return () => ende.abort();
  }, [error]);

  return (
    <section className="skopf" data-bild="nein">
      <div className="wrap pb-16 pt-10">
        <h1 className="skopf__titel" data-size="lang">
          Diese Seite hat nicht richtig geladen
        </h1>
        <p className="type-lead mt-5 max-w-[38rem]">Vielleicht war die Verbindung kurz weg. Bitte laden Sie die Seite neu. Sie können uns auch anrufen.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" className="btn btn--tinte" onClick={neuLaden}>
            Seite neu laden
          </button>
          <a href={phone.telHref} className="btn btn--linie">
            Anrufen: {phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
