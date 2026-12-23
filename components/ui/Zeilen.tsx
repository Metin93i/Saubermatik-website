import Link from "next/link";
import "./zeilen.css";

export type Zeile = { href: string; title: string; line?: string };

/**
 * Große Linkliste. Beim Zeigen zieht eine orange Bahn über die Zeile, wie mit dem Abzieher.
 */
export function Zeilen({ items, level = 3, className = "" }: { items: readonly Zeile[]; level?: 2 | 3; className?: string }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <ul className={`bahnen ${className}`}>
      {items.map((item, i) => (
        <li key={item.href + item.title} data-zeile={i}>
          <Link href={item.href} className="bahn">
            <Heading className="bahn__titel">{item.title}</Heading>
            {item.line ? <span className="bahn__text">{item.line}</span> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
