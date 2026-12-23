"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode, type SyntheticEvent } from "react";
import { Bild, type BildSrc } from "@/components/ui/Bild";
import "./schaufenster.css";

export type Auslage = { href: string; src: BildSrc; grund: string; position: string };

const GROSS_MIT_MAUS = "(hover: hover) and (min-width: 64rem)";

/** Welches Bild vorn liegt und welches darunter noch zu sehen ist. */
type Stand = { vorn: number; hinten: number | null };
const ERSTES: Stand = { vorn: 0, hinten: null };

function beobachte(melden: () => void) {
  const mq = window.matchMedia(GROSS_MIT_MAUS);
  mq.addEventListener("change", melden);
  return () => mq.removeEventListener("change", melden);
}

/**
 * Überschrift und Bild links, Liste rechts.
 * Zeigt jemand auf eine Zeile oder geht mit der Tastatur darauf, wischt der Abzieher ihr Bild ins Fenster.
 * Die kurze Pause verhindert Unruhe, wenn die Maus nur darüber hinwegfährt.
 * Auf dem Handy steht dort nur das erste Bild.
 */
export function Schaufenster({ id, title, auslagen, children }: { id: string; title: string; auslagen: readonly Auslage[]; children: ReactNode }) {
  const [stand, setStand] = useState<Stand>(ERSTES);
  const mitMaus = useSyncExternalStore(beobachte, () => window.matchMedia(GROSS_MIT_MAUS).matches, () => false);
  const { vorn, hinten } = mitMaus ? stand : ERSTES;
  const uhr = useRef(0);
  useEffect(() => () => window.clearTimeout(uhr.current), []);

  const zeige = (e: SyntheticEvent, nach: number) => {
    window.clearTimeout(uhr.current);
    const zeile = (e.target as Element).closest<HTMLElement>("[data-zeile]")?.dataset.zeile;
    if (zeile === undefined) return;
    const i = Number(zeile);
    uhr.current = window.setTimeout(() => setStand((alt) => (alt.vorn === i ? alt : { vorn: i, hinten: alt.vorn })), nach);
  };

  return (
    <div className="wrap grid gap-x-6 gap-y-7 lg:grid-cols-12">
      <div className="lg:sticky lg:top-[calc(var(--kopf)+2rem)] lg:col-span-4 lg:self-start">
        <h2 id={id}>{title}</h2>
        {/* Dasselbe Ziel wie die Zeile rechts, daher für Tastatur und Screenreader ausgeblendet. */}
        <Link href={auslagen[vorn].href} tabIndex={-1} aria-hidden className="schaufenster">
          {auslagen.map((a, i) =>
            i === 0 || mitMaus ? (
              <span
                key={a.href}
                className="schaufenster__bild"
                data-lage={i === vorn ? (hinten === null ? "ruht" : "vorn") : i === hinten ? "hinten" : undefined}
                style={{ "--grund": a.grund } as CSSProperties}
              >
                <Bild src={a.src} alt="" sizes="(min-width: 64rem) 28rem, 100vw" style={{ objectPosition: a.position }} />
              </span>
            ) : null,
          )}
        </Link>
      </div>
      <div className="lg:col-span-7 lg:col-start-6" onPointerOver={(e) => zeige(e, 90)} onFocus={(e) => zeige(e, 0)}>
        {children}
      </div>
    </div>
  );
}
