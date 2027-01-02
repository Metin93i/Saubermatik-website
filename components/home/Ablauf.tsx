import { Button } from "@/components/ui/Button";
import { Schritte } from "@/components/ui/Schritte";
import type { Schritt } from "@/content/types";
import { REQUEST_HREF, REQUEST_LABEL } from "@/lib/config/navigation";

const SCHRITTE: readonly Schritt[] = [
  {
    title: "Anfrage",
    text: "Sie schreiben oder rufen an. Eine Antwort bekommen Sie in der Regel innerhalb eines Werktags.",
  },
  {
    title: "Fotos und Angaben",
    text: "Sie schicken uns ein paar Fotos und die ungefähre Größe. Fehlt uns etwas, fragen wir nach.",
  },
  {
    title: "Angebot und Start",
    text: "Sie bekommen ein schriftliches Angebot. Passt es für Sie, vereinbaren wir den ersten Termin.",
  },
];

/** Drei Schritte bis zum Start. Die Fläche füllt sich beim Scrollen orange, einen Schritt nach dem anderen. */
export function Ablauf() {
  return (
    <section className="abschnitt orangezug bg-weiss" aria-labelledby="ablauf">
      <div className="wrap">
        <h2 id="ablauf" className="type-kapitel max-w-[13em]">
          In drei Schritten zum Angebot
        </h2>
        <Schritte items={SCHRITTE} breit gross className="mt-10 lg:mt-16" />
        <Button href={REQUEST_HREF} variant="tinte" className="mt-10 lg:mt-14">
          {REQUEST_LABEL}
        </Button>
      </div>
    </section>
  );
}
