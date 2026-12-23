import { Schritte } from "@/components/ui/Schritte";
import type { Schritt } from "@/content/types";

const SCHRITTE: readonly Schritt[] = [
  {
    title: "Anfrage",
    text: "Sie schreiben oder rufen an. Eine Antwort bekommen Sie in der Regel innerhalb eines Werktags.",
  },
  {
    title: "Besichtigung",
    text: "Wir sehen uns das Objekt gemeinsam an und klären, was gebraucht wird. Das ist kostenlos.",
  },
  {
    title: "Angebot und Start",
    text: "Sie bekommen ein schriftliches Angebot. Passt es für Sie, vereinbaren wir den ersten Termin.",
  },
];

/** Drei Schritte bis zum Start. */
export function Ablauf() {
  return (
    <section className="abschnitt bg-weiss" aria-labelledby="ablauf">
      <div className="wrap">
        <h2 id="ablauf" className="max-w-[16em]">
          In drei Schritten zum sauberen Objekt
        </h2>
        <Schritte items={SCHRITTE} breit className="mt-10 lg:mt-16" />
      </div>
    </section>
  );
}
