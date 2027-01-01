"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Bild } from "@/components/ui/Bild";

/** Länge des Films in Sekunden und ab wann welches Kapitel läuft. */
const DAUER = 15;
const KAPITEL: readonly { titel: string; ab: number }[] = [
  { titel: "Außenflächen", ab: 0 },
  { titel: "Glas", ab: 3.8 },
  { titel: "Innenreinigung", ab: 7.2 },
  { titel: "Grünpflege", ab: 11.5 },
];

/** Am Handy ist nur ein Ausschnitt zu sehen. Er folgt dem Geschehen: [Sekunde, waagrechte Position in Prozent]. */
const BLICK: readonly (readonly [number, number])[] = [
  [0, 74],
  [0.75, 92],
  [1.5, 50],
  [3.6, 55],
  [4.5, 82],
  [5.5, 80],
  [6.1, 42],
  [7, 62],
  [7.9, 17],
  [9.5, 22],
  [10.8, 50],
  [11.8, 55],
  [12.8, 80],
  [15, 80],
];

function blick(t: number) {
  const i = BLICK.findIndex(([s]) => s >= t);
  if (i <= 0) return (i === 0 ? BLICK[0] : BLICK[BLICK.length - 1])[1];
  const [a, x] = BLICK[i - 1];
  const [b, y] = BLICK[i];
  return x + ((y - x) * (t - a)) / (b - a);
}

/**
 * Kamerafahrt durch ein Haus, die am Scrollen hängt: runter fährt sie vorwärts, hoch rückwärts.
 * Gescrollt wird ganz normal, nur die Bühne bleibt so lange stehen. Danach beginnt die Seite.
 * Der Film ist mit KI erstellt, der Hinweis dazu bleibt sichtbar. Ohne Bewegung steht nur das erste Bild.
 */
export function Startfilm({ children }: { children: ReactNode }) {
  const [lauf, setLauf] = useState(false);
  const [kapitel, setKapitel] = useState(0);
  const abschnitt = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const balken = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const frage = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lesen = () => setLauf(!frage.matches);
    lesen();
    frage.addEventListener("change", lesen);
    return () => frage.removeEventListener("change", lesen);
  }, []);

  // Solange der Film zu sehen ist, schwebt der Kopf darüber und die Handy-Leiste ist weg.
  useEffect(() => {
    const el = abschnitt.current;
    if (!el) return;
    const wurzel = document.documentElement;
    const merken = () => wurzel.toggleAttribute("data-nach-film", el.getBoundingClientRect().bottom < window.innerHeight * 0.6);
    merken();
    window.addEventListener("scroll", merken, { passive: true });
    return () => {
      window.removeEventListener("scroll", merken);
      wurzel.removeAttribute("data-nach-film");
    };
  }, []);

  useEffect(() => {
    const el = abschnitt.current;
    const v = video.current;
    if (!el || !v || !lauf) return;
    let ziel = 0;
    let stand = 0;
    let bild = 0;

    const zeichnen = () => {
      stand += (ziel - stand) * 0.22;
      if (Math.abs(ziel - stand) < 0.02) stand = ziel;
      const ende = v.duration || DAUER;
      if (v.readyState > 0 && !v.seeking && Math.abs(v.currentTime - stand) > 0.02) v.currentTime = Math.min(stand, ende - 0.05);
      el.style.setProperty("--blick", `${blick(stand)}%`);
      KAPITEL.forEach((k, i) => {
        const bis = KAPITEL[i + 1]?.ab ?? DAUER;
        const anteil = Math.min(1, Math.max(0, (stand - k.ab) / (bis - k.ab)));
        balken.current[i]?.style.setProperty("scale", `${anteil} 1`);
      });
      setKapitel(KAPITEL.reduce((n, k, i) => (stand >= k.ab ? i : n), 0));
      bild = stand !== ziel || Math.abs(v.currentTime - stand) > 0.06 ? requestAnimationFrame(zeichnen) : 0;
    };
    const lesen = () => {
      const r = el.getBoundingClientRect();
      const weg = r.height - window.innerHeight;
      ziel = weg > 0 ? Math.min(1, Math.max(0, -r.top / weg)) * DAUER : 0;
      if (!bild) bild = requestAnimationFrame(zeichnen);
    };
    // Safari am iPhone zeigt gesuchte Bilder erst, wenn das Video einmal angespielt wurde.
    const wecken = () => {
      v.muted = true;
      v.play()
        .then(() => v.pause())
        .catch(() => undefined)
        .finally(lesen);
    };
    if (v.readyState > 0) wecken();
    else v.addEventListener("loadedmetadata", wecken, { once: true });
    lesen();
    window.addEventListener("scroll", lesen, { passive: true });
    window.addEventListener("resize", lesen);
    return () => {
      cancelAnimationFrame(bild);
      v.removeEventListener("loadedmetadata", wecken);
      window.removeEventListener("scroll", lesen);
      window.removeEventListener("resize", lesen);
    };
  }, [lauf]);

  function springe(i: number) {
    const el = abschnitt.current;
    if (!el) return;
    const weg = el.offsetHeight - window.innerHeight;
    // Ein Stück ins Kapitel hinein, damit man sieht, worum es geht.
    const t = Math.min(DAUER, KAPITEL[i].ab + (i === 0 ? 0 : 1));
    window.scrollTo({ top: el.offsetTop + (t / DAUER) * weg, behavior: "smooth" });
  }

  return (
    <section ref={abschnitt} className="fahrt" data-lauf={lauf || undefined} data-kapitel={kapitel} aria-labelledby="start-titel">
      <div className="fahrt__buehne">
        <div className="fahrt__bild">
          <Bild
            src="/images/ki-fahrt.jpg"
            alt="Ein Bürohaus aus hellem Backstein. Davor reinigt eine Person den Hof mit dem Hochdruckreiniger."
            sizes="(orientation: portrait) 180vh, 100vw"
            vorrang
          />
          {lauf ? <video ref={video} src="/video/fahrt.mp4" muted playsInline preload="auto" aria-hidden="true" tabIndex={-1} /> : null}
        </div>
        <p className="fahrt__hinweis">{lauf ? "Film mit KI erstellt" : "Bild mit KI erstellt"}</p>
        <div className="fahrt__unten">
          <div className="fahrt__text">{children}</div>
          {lauf ? (
            <ol className="fahrt__kapitel" aria-label="Kapitel im Film">
              {KAPITEL.map((k, i) => (
                <li key={k.titel}>
                  <button type="button" onClick={() => springe(i)} aria-current={i === kapitel ? "step" : undefined}>
                    <span className="fahrt__balken" aria-hidden="true">
                      <span
                        ref={(s) => {
                          balken.current[i] = s;
                        }}
                        style={{ scale: "0 1" } as CSSProperties}
                      />
                    </span>
                    <span className="fahrt__titel">{k.titel}</span>
                  </button>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </div>
    </section>
  );
}
