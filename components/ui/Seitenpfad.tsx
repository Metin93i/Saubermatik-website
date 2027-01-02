import Link from "next/link";
import type { Crumb } from "@/lib/seo/jsonld";

/** Sichtbarer Seitenpfad. Dieselben Einträge gehen in die strukturierten Daten. */
export function Seitenpfad({ items }: { items: readonly Crumb[] }) {
  return (
    <nav aria-label="Seitenpfad" className="seitenpfad">
      <ol>
        {items.map((item, i) => (
          <li key={item.path}>
            {i === items.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={item.path}>{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
