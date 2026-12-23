"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { REQUEST_HREF } from "@/lib/config/navigation";
import { getBusinessPhone, whatsappHref } from "@/lib/phone";

const CELL = "flex min-h-14 items-center justify-center px-2 text-base font-bold";

/**
 * Leiste am unteren Rand auf dem Handy: anrufen, schreiben, anfragen.
 * Auf der Kontaktseite fehlt sie, dort stört sie das Formular.
 */
export function MobileStickyCta() {
  const pathname = usePathname();
  const [away, setAway] = useState(false);
  const hidden = pathname.startsWith("/kontakt");

  // Kommt der Fuß ins Bild, gleitet die Leiste weg. Dann sind Impressum und Datenschutz frei.
  useEffect(() => {
    const foot = document.querySelector("body > footer");
    if (!foot || hidden) return;
    const io = new IntersectionObserver(([entry]) => setAway(entry.isIntersecting));
    io.observe(foot);
    return () => io.disconnect();
  }, [hidden]);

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
