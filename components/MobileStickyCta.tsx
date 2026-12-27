"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { REQUEST_LABEL, anfrageLink, whatsappSatz } from "@/lib/config/navigation";
import { getBusinessPhone, whatsappHref } from "@/lib/phone";

const OHNE_LEISTE = ["/kontakt", "/impressum", "/datenschutz"];

/** `wrap-normal`: Auch bei großer Schrift bricht kein Wort mitten durch. */
const CELL = "flex min-h-14 items-center justify-center px-1 text-center text-base leading-tight font-bold wrap-normal";

/**
 * Leiste am unteren Rand auf dem Handy: anrufen, schreiben, anfragen.
 * Sie kommt erst, wenn die Knöpfe im Seitenkopf aus dem Bild sind.
 * Auf der Kontaktseite stört sie das Formular. Impressum und Datenschutz bleiben ganz frei.
 * Bei starker Vergrößerung fällt WhatsApp weg, damit die beiden anderen lesbar bleiben.
 */
export function MobileStickyCta() {
  const pathname = usePathname();
  const [away, setAway] = useState(true);
  const hidden = OHNE_LEISTE.some((p) => pathname.startsWith(p));

  // Die Leiste ist weg, solange die Knöpfe im Seitenkopf zu sehen sind. Unten bleibt sie, der Fuß hat dafür Platz.
  useEffect(() => {
    if (hidden) return;
    const targets = document.querySelectorAll("[data-kopfknoepfe]");
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setAway(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [hidden, pathname]);

  if (hidden) return null;
  return (
    <nav
      aria-label="Schnell Kontakt aufnehmen"
      inert={away}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-tinte bg-weiss pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ease-(--ease-ruhig) md:hidden ${
        away ? "translate-y-full" : ""
      }`}
    >
      <div className="grid grid-cols-[1fr_1.05fr_1.7fr] max-[15rem]:grid-cols-[1fr_1.7fr]">
        <a href={getBusinessPhone().telHref} className={`${CELL} border-r border-linie`}>
          Anrufen
        </a>
        <a href={whatsappHref(whatsappSatz(pathname))} target="_blank" rel="noopener noreferrer" className={`${CELL} max-[15rem]:hidden`}>
          WhatsApp
        </a>
        <Link href={anfrageLink(pathname)} className={`${CELL} bg-orange`}>
          {REQUEST_LABEL}
        </Link>
      </div>
    </nav>
  );
}
