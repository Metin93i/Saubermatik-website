import type { Abschnitt } from "@/content/types";

/** Links zu den Abschnitten derselben Seite. Für Ratgeber und Datenschutz. */
export function Verzeichnis({ sections }: { sections: readonly Pick<Abschnitt, "id" | "title">[] }) {
  return (
    <ul className="verzeichnis">
      {sections.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="link">
            {s.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
