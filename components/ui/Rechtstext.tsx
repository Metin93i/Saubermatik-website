import { Bloecke } from "@/components/ui/Bloecke";
import type { Abschnitt } from "@/content/types";
import "./rechtstext.css";

/** Viele kurze Abschnitte: Überschrift links, Text rechts, dazwischen Linien. Für Impressum und Datenschutz. */
export function Rechtstext({ sections, verzeichnis = false }: { sections: readonly Abschnitt[]; verzeichnis?: boolean }) {
  return (
    <div className="bg-weiss">
      <div className="wrap rechtstext">
        {verzeichnis ? (
          <nav className="rechtstext__teil" aria-labelledby="verzeichnis">
            <h2 id="verzeichnis">Auf dieser Seite</h2>
            <ul className="rechtstext__verzeichnis">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="link">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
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
