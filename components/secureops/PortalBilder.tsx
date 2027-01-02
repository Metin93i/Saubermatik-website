import { Bild, type BildSrc } from "@/components/ui/Bild";
import { Button } from "@/components/ui/Button";
import "./portal-bilder.css";

const HANDY: readonly { src: BildSrc; titel: string; text: string; alt: string }[] = [
  {
    src: "/images/portal-qr-meldung-handy.png",
    titel: "1. Code scannen und melden",
    text: "Ohne App und ohne Anmeldung.",
    alt: "SecureOps am Handy: Auswahl zwischen Verschmutzung, Schaden, Müll und etwas anderem.",
  },
  {
    src: "/images/portal-meldungsliste-handy.png",
    titel: "2. Alle Meldungen sehen",
    text: "Jede Meldung hat eine Nummer und einen Stand.",
    alt: "SecureOps am Handy: Liste der Meldungen mit dem jeweiligen Stand.",
  },
  {
    src: "/images/portal-meldung-detail-handy.png",
    titel: "3. Stand verfolgen",
    text: "Eingegangen, in Bearbeitung, erledigt.",
    alt: "SecureOps am Handy: eine einzelne Meldung mit Verlauf und Gespräch.",
  },
];

/** Echte Bildschirmfotos aus dem Portal mit erfundenen Beispieldaten. `kurz` ist die Fassung für die Startseite. */
export function PortalBilder({ kurz = false }: { kurz?: boolean }) {
  return (
    <section className="abschnitt bg-ops-papier" aria-labelledby="portal">
      <div className={`wrap ${kurz ? "portal--kurz" : ""}`}>
        <div>
          <h2 id="portal">So sieht SecureOps aus</h2>
          <p className="mt-4 max-w-[36rem]">
            SecureOps ist unser Kundenportal und kostet nicht extra. Etwas fällt auf? Code scannen, kurz melden, Stand verfolgen. Die Bilder zeigen erfundene Beispieldaten.
          </p>
        </div>
        <ol className="portal__reihe" tabIndex={0} aria-label="Bilder aus dem Portal">
          {HANDY.map((b) => (
            <li key={b.src}>
              <Bild src={b.src} alt={b.alt} sizes="(min-width: 640px) 17rem, 70vw" className="portal__bild" />
              <p className="mt-4 font-bold">{b.titel}</p>
              <p className="type-klein text-grau">{b.text}</p>
            </li>
          ))}
        </ol>
        {kurz ? (
          <div>
            <Button href="/secureops" variant="linie">
              Mehr über SecureOps
            </Button>
          </div>
        ) : (
          <figure className="mt-10">
            <Bild
              src="/images/portal-meldungsliste-rechner.png"
              alt="SecureOps am Rechner: Liste der Meldungen einer Hausverwaltung."
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="portal__bild h-auto w-full"
            />
            <figcaption className="type-klein mt-3 text-grau">Am Rechner sehen Sie alle Objekte auf einen Blick.</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
