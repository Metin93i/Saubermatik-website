import { Bloecke } from "@/components/ui/Bloecke";
import { Verzeichnis } from "@/components/ui/Verzeichnis";
import type { Abschnitt } from "@/content/types";

/** Viele kurze Abschnitte: Überschrift links, Text rechts, dazwischen Linien. Für Impressum und Datenschutz. */
export function Rechtstext({ sections, verzeichnis = false }: { sections: readonly Abschnitt[]; verzeichnis?: boolean }) {
  return (
    <div className="bg-weiss">
      <div className="wrap rechtstext">
        {verzeichnis ? (
          <nav className="rechtstext__teil" aria-labelledby="verzeichnis">
            <h2 id="verzeichnis">Auf dieser Seite</h2>
            <Verzeichnis sections={sections} />
          </nav>
        ) : null}
        {sections.map((s) => (
          <section key={s.id} className="rechtstext__teil" aria-labelledby={s.id}>
            <h2 id={s.id}>{s.title}</h2>
            <Bloecke blocks={s.blocks} />
          </section>
        ))}
      </div>
    </div>
  );
}
