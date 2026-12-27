"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { anfrageLink, whatsappSatz } from "@/lib/config/navigation";
import { getBusinessPhone, whatsappHref } from "@/lib/phone";

/** `wrap-normal`: Auch bei großer Schrift bricht kein Wort mitten durch. */
const CELL = "flex min-h-14 items-center justify-center px-1 text-center text-base leading-tight font-bold wrap-normal";

/**
 * Leiste am unteren Rand auf dem Handy: anrufen, schreiben, anfragen. Auf jeder Seite und ohne Scrollen sichtbar.
 * Bei starker Vergrößerung fällt WhatsApp weg, damit die beiden anderen lesbar bleiben.
 */
export function MobileStickyCta() {
  const pathname = usePathname();
  return (
    <nav aria-label="Schnell Kontakt aufnehmen" className="fixed inset-x-0 bottom-0 z-30 border-t border-tinte bg-weiss pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="grid grid-cols-[1fr_1.1fr_1fr] max-[15rem]:grid-cols-2">
        <a href={getBusinessPhone().telHref} className={`${CELL} border-r border-linie`}>
          Anrufen
        </a>
        <a href={whatsappHref(whatsappSatz(pathname))} target="_blank" rel="noopener noreferrer" className={`${CELL} max-[15rem]:hidden`}>
          WhatsApp
        </a>
        <Link href={pathname === "/kontakt" ? "#kontakt-anfrage" : anfrageLink(pathname)} className={`${CELL} bg-orange`}>
          Anfrage
        </Link>
      </div>
    </nav>
  );
}
