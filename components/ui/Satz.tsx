import Link from "next/link";
import { Fragment } from "react";

/**
 * Hält in einer Zeile, was zusammengehört: „E-Mail“, „112-198“, „§ 2“, „DIN EN 13549“, „22 Uhr“.
 * U+2060 verbietet den Umbruch nach einem Strich, U+00A0 ist ein Leerzeichen ohne Umbruch.
 */
export const fest = (text: string) =>
  text
    .replace(/\b(E|112)-(?=Mail|198)/g, "$1-\u2060")
    .replace(/\bDIN EN (?=\d)/g, "DIN\u00a0EN\u00a0")
    .replace(/(§|\bAbs\.|\bArt\.|\bDGUV) (?=\d)/g, "$1\u00a0")
    .replace(/(\d) (?=(?:Uhr|Euro|Prozent|Meter|Zentimeter)\b)/g, "$1\u00a0");

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Text aus Inhalten. Macht aus [Text](/pfad) einen Link. */
export function Satz({ children }: { children: string }) {
  const parts = children.split(LINK);
  if (parts.length === 1) return fest(children);
  // split liefert abwechselnd: Text, Linktext, Ziel
  return parts.map((part, i) => {
    if (i % 3 === 0) return <Fragment key={i}>{fest(part)}</Fragment>;
    if (i % 3 === 2) return null;
    const href = parts[i + 1];
    // Fremde Seiten, Telefon und E-Mail sind einfache Links.
    return /^[a-z]+:/.test(href) ? (
      <a key={i} href={href} rel={href.startsWith("http") ? "noopener" : undefined} className={href.startsWith("tel:") ? "link whitespace-nowrap" : "link"}>
        {fest(part)}
      </a>
    ) : (
      <Link key={i} href={href} className="link">
        {fest(part)}
      </Link>
    );
  });
}
