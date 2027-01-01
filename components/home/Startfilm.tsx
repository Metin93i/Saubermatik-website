"use client";

import { useState } from "react";
import { Bild, type BildSrc } from "@/components/ui/Bild";

const KAPITEL: readonly { titel: string; src: BildSrc; alt: string }[] = [
  { titel: "Büro", src: "/images/ki-buero.jpg", alt: "Eine Person wischt den Boden einer hellen Eingangshalle." },
  { titel: "Fenster", src: "/images/ki-fenster.jpg", alt: "Eine Person reinigt Fenster eines Bürohauses mit einer langen Stange." },
  { titel: "Außenanlagen", src: "/images/ki-garten.jpg", alt: "Eine Person schneidet eine Hecke vor einem Bürohaus." },
  { titel: "Winterdienst", src: "/images/ki-winter.jpg", alt: "Eine Person räumt Schnee vom Weg zu einem Bürohaus." },
];

/**
 * Großer Film oben auf der Startseite: ein Kapitel je Leistung.
 * Bis die KI-Videos da sind, sind es KI-Bilder mit langsamer Kamerafahrt. Der Hinweis „mit KI erstellt“ bleibt sichtbar.
 * Bei „weniger Bewegung“ steht das erste Bild, gewechselt wird nur per Knopf.
 */
export function Startfilm() {
  const [aktiv, setAktiv] = useState(0);
  const [halt, setHalt] = useState(false);
  const weiter = () => setAktiv((i) => (i + 1) % KAPITEL.length);

  return (
    <div className="film" data-halt={halt || undefined}>
      {KAPITEL.map((k, i) => (
        <div key={k.src} className="film__bild" data-aktiv={i === aktiv || undefined} aria-hidden={i !== aktiv}>
          <Bild src={k.src} alt={k.alt} sizes="100vw" vorrang={i === 0} />
        </div>
      ))}
      <p className="film__hinweis">Bilder mit KI erstellt</p>
      <div className="film__leiste">
        {KAPITEL.map((k, i) => (
          <button key={k.src} type="button" className="film__kapitel" aria-pressed={i === aktiv} onClick={() => setAktiv(i)}>
            <span className="film__balken">
              {i === aktiv ? <span key={aktiv} onAnimationEnd={weiter} /> : null}
            </span>
            {k.titel}
          </button>
        ))}
        <button type="button" className="film__halt" onClick={() => setHalt((h) => !h)}>
          {halt ? "Abspielen" : "Anhalten"}
        </button>
      </div>
    </div>
  );
}
