"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { REQUEST_HREF } from "@/lib/config/navigation";
import { getBusinessPhone, whatsappHref } from "@/lib/phone";

const OHNE_LEISTE = ["/kontakt", "/impressum", "/datenschutz"];

const CELL = "flex min-h-14 items-center justify-center px-2 text-base font-bold";

/**
 * Leiste am unteren Rand auf dem Handy: anrufen, schreiben, anfragen.
 * Sie kommt erst, wenn die Knöpfe im Seitenkopf aus dem Bild sind.
 * Auf der Kontaktseite stört sie das Formular. Impressum und Datenschutz bleiben ganz frei.
 */
export function MobileStickyCta() {
  const pathname = usePathname();
  const [away, setAway] = useState(true);
  const hidden = OHNE_LEISTE.some((p) => pathname.startsWith(p));

  // Die Leiste ist weg, solange die Knöpfe im Seitenkopf oder der Fuß zu sehen sind.
  useEffect(() => {
    if (hidden) return;
    const targets = document.querySelectorAll("[data-kopfknoepfe], body > footer");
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
      <div className="grid grid-cols-[1fr_1fr_1.25fr]">
        <a href={getBusinessPhone().telHref} className={`${CELL} border-r border-linie`}>
          Anrufen
        </a>
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={CELL}>
          WhatsApp
        </a>
        <Link href={REQUEST_HREF} className={`${CELL} bg-orange`}>
          Angebot
        </Link>
      </div>
    </nav>
  );
}
