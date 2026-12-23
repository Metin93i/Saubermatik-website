import Link from "next/link";
import { Fragment } from "react";

/** Hält „E-Mail“ und „112-198“ in einer Zeile. Das unsichtbare Zeichen U+2060 verbietet den Umbruch nach dem Strich. */
const fest = (text: string) => text.replace(/\b(E|112)-(?=Mail|198)/g, "$1-\u2060");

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
        {part}
      </a>
    ) : (
      <Link key={i} href={href} className="link">
        {part}
      </Link>
    );
  });
}
