import Link from "next/link";
import { Fragment } from "react";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Text aus Inhalten. Macht aus [Text](/pfad) einen Link. */
export function Satz({ children }: { children: string }) {
  const parts = children.split(LINK);
  if (parts.length === 1) return children;
  // split liefert abwechselnd: Text, Linktext, Ziel
  return parts.map((part, i) => {
    if (i % 3 === 0) return <Fragment key={i}>{part}</Fragment>;
    if (i % 3 === 2) return null;
    const href = parts[i + 1];
    const external = /^https?:/.test(href);
    return external ? (
      <a key={i} href={href} rel="noopener" className="link">
        {part}
      </a>
    ) : (
      <Link key={i} href={href} className="link">
        {part}
      </Link>
    );
  });
}
