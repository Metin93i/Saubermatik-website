"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Damit die Zurück-Taste auch nach einem Sprung auf derselben Seite stimmt, zum Beispiel aus dem Verzeichnis eines Ratgebers.
 * Für so einen Sprung legt der Browser selbst einen Eintrag im Verlauf an. Next.js kennt ihn nicht.
 * Kommt jemand später dorthin zurück, bliebe sonst die falsche Seite unter der richtigen Adresse stehen.
 */
export function Sprungmarken() {
  const pathname = usePathname();
  useEffect(() => {
    const trageEin = () => {
      if (window.history.state) return;
      // Auf dieser Seite: Next.js schreibt dabei seine Angaben in den Eintrag.
      if (window.location.pathname === pathname) window.history.replaceState(null, "", window.location.href);
      // Eine andere Seite: Der Eintrag stammt aus der Zeit, bevor das Skript da war. Dann hilft nur neu laden.
      else window.location.reload();
    };
    window.addEventListener("popstate", trageEin);
    return () => window.removeEventListener("popstate", trageEin);
  }, [pathname]);
  return null;
}
