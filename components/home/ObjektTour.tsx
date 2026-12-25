"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SceneFrame } from "@/components/three/SceneFrame";
import { OBJEKT_STATIONS } from "@/components/three/scenes";

const NAMES = ["Überblick", "Glas", "Innen", "Außen", "Winter", "Melden"];
const MELDEN = NAMES.indexOf("Melden");

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Kopfbereich und Rundgang am Gebäudemodell.
 * Der Text scrollt normal. Das Modell bleibt stehen und zeigt die Stelle, um die es gerade geht.
 *
 * Text kommt fertig vom Server. Jeder Abschnitt trägt `data-station` (0 = Überblick).
 * Hier wird nur gemessen, welche Station dran ist.
 */
export function ObjektTour({ hero, children }: { hero: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    const box = stage.current;
    if (!el || !box) return;
    let centers: number[] = [];
    let line = 0;
    let raf = 0;

    // Mitte jedes Abschnitts und Leselinie: die Höhe, auf der gerade gelesen wird.
    const measure = () => {
      const top = window.scrollY;
      centers = [...el.querySelectorAll<HTMLElement>("[data-station]")].map((node) => {
        const r = node.getBoundingClientRect();
        return r.top + top + r.height / 2;
      });
      const wide = window.matchMedia("(min-width: 64rem)").matches;
      const head = wide ? 0 : box.offsetHeight + (document.querySelector<HTMLElement>("body > header")?.offsetHeight ?? 0);
      line = (window.innerHeight + head) / 2;
      // Ganz oben auf der Seite steht immer der Überblick, auch auf hohen Bildschirmen.
      centers[0] = Math.max(centers[0], line);
      update();
    };

    const update = () => {
      raf = 0;
      if (centers.length < 2) return;
      const y = window.scrollY + line;
      let i = 0;
      while (i < centers.length - 2 && y >= centers[i + 1]) i++;
      const f = clamp01((y - centers[i]) / (centers[i + 1] - centers[i]));
      // Nahe der Mitte ruht die Kamera. Dazwischen fährt sie.
      progress.current = i + clamp01((f - 0.24) / 0.52);
      setActive(Math.round(progress.current));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const goTo = (index: number) => {
    const target = root.current?.querySelector<HTMLElement>(`[data-station="${index}"]`);
    if (!target) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
  };

  return (
    <section ref={root} className="tour" data-active={active} aria-label="Unsere Leistungen am Gebäude">
      <div className="tour__held" data-station={0}>
        {hero}
      </div>
      <div ref={stage} className="tour__buehne">
        <div className="tour__bild">
          <SceneFrame
            scene="objekt"
            stations={OBJEKT_STATIONS}
            station={active}
            priority
            parallax
            progress={progress}
            sizes="(min-width: 64rem) 96vw, 100vw"
          />
          <span aria-hidden className="tour__wisch" />
        </div>
        <div className="tour__leiste">
          <p className="tour__legende">{active === MELDEN ? "Blau gehört zu SecureOps." : "Orange zeigt, wo wir arbeiten."}</p>
          <ol className="tour__stationen">
            {NAMES.map((name, i) => (
              <li key={name}>
                <button type="button" aria-current={i === active ? "step" : undefined} onClick={() => goTo(i)}>
                  {name}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="tour__kapitel">{children}</div>
    </section>
  );
}
