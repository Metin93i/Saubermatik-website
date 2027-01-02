"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Der Film als Bildfolge. Quer für Rechner, hoch fürs Handy. Der Ordner trägt eine Nummer, weil der Browser die Bilder
 * ein Jahr lang behält: Bei neuen Bildern wird aus v2 der Ordner v3.
 */
const ORDNER = "/film/v2";
const BILDER = 337;
/** „fenster“: So viele entpackte Bilder liegen vor und hinter der aktuellen Stelle bereit. Mehr kostet am Handy zu viel Speicher. */
const QUER = { ordner: `${ORDNER}/quer`, breite: 1600, hoehe: 900, fenster: 9 };
const HOCH = { ordner: `${ORDNER}/hoch`, breite: 810, hoehe: 1728, fenster: 7 };

/** Vier Kapitel, alle gleich lang. */
const KAPITEL = ["Außenflächen", "Glas", "Innenreinigung", "Grünpflege"] as const;
/** Am Ende des Films werden die Kapitel zu Sprungzielen auf der Seite. */
const ZIELE = [
  { href: "#leistungen", text: "Alle Leistungen" },
  { href: "#einblicke", text: "Unsere Arbeit" },
  { href: "#ablauf", text: "Ablauf" },
] as const;

const datei = (ordner: string, i: number) => `${ordner}/${String(i).padStart(3, "0")}.webp`;
const grenze = (x: number) => Math.min(1, Math.max(0, x));

type Stand = { zeichne: () => void; ende: () => void };

/** Lädt die Bilder und malt das passende auf die Leinwand. Zwischen zwei Bildern wird überblendet, das läuft weicher. */
function abspieler(film: HTMLElement, buehne: HTMLElement, leinwand: HTMLCanvasElement, hoch: boolean, melde: (p: number) => void): Stand {
  const satz = hoch ? HOCH : QUER;
  leinwand.width = satz.breite;
  leinwand.height = satz.hoehe;
  const stift = leinwand.getContext("2d", { alpha: false });
  const roh: (Blob | undefined)[] = [];
  const fertig = new Map<number, ImageBitmap>();
  const inArbeit = new Set<number>();
  const geholt = new Set<number>();
  // Erst grob über den ganzen Film, dann immer feiner. So stimmt das Bild auch, wenn jemand sofort schnell scrollt.
  const reihe = [...new Set([12, 6, 3, 1].flatMap((s) => Array.from({ length: Math.ceil(BILDER / s) }, (_, k) => k * s)).concat(BILDER - 1))];
  const grob = Math.ceil(BILDER / 12);
  let naechstes = 0;
  let stelle = -1;
  let gemalt = "";
  let zuletzt = 0;
  let lauf = 0;
  let aus = false;
  let alles = false;
  let helfer = 0;

  const anteil = () => {
    const weg = film.offsetHeight - buehne.offsetHeight;
    return weg > 0 ? grenze(-film.getBoundingClientRect().top / weg) : 0;
  };

  function waehle() {
    if (naechstes >= grob) {
      const mitte = Math.round(Math.max(0, stelle));
      for (let d = 0; d <= satz.fenster * 2; d++) {
        for (const i of [mitte + d, mitte - d]) if (i >= 0 && i < BILDER && !geholt.has(i)) return i;
      }
    }
    while (naechstes < reihe.length) {
      const i = reihe[naechstes++];
      if (!geholt.has(i)) return i;
    }
    return -1;
  }

  const sichtbar = () => film.getBoundingClientRect().bottom > 0;

  /** Lädt, solange der Film zu sehen ist. Wer ihn überspringt, bekommt zuerst die Bilder der Seite. */
  async function hole() {
    while (!aus && sichtbar()) {
      const i = waehle();
      if (i < 0) {
        alles = true;
        return;
      }
      geholt.add(i);
      try {
        const antwort = await fetch(datei(satz.ordner, i), { priority: "low" });
        if (antwort.ok) roh[i] = await antwort.blob();
        zeichne();
      } catch {
        // Fehlt ein Bild, springt das Nachbarbild ein.
      }
    }
  }

  function lade() {
    while (!aus && !alles && helfer < 6 && sichtbar()) {
      helfer++;
      void hole().finally(() => helfer--);
    }
  }

  function entpacke(i: number) {
    const b = roh[i];
    if (!b || fertig.has(i) || inArbeit.has(i) || inArbeit.size >= 4) return;
    inArbeit.add(i);
    createImageBitmap(b)
      .then((bild) => {
        if (aus) return bild.close();
        fertig.set(i, bild);
        zeichne();
      })
      .catch(() => {
        roh[i] = undefined;
      })
      .finally(() => inArbeit.delete(i));
  }

  function male() {
    const unten = Math.floor(stelle);
    const a = fertig.get(unten);
    const b = fertig.get(unten + 1);
    const rest = stelle - unten;
    if (a && (b || rest < 0.02)) {
      const misch = Math.round(rest * 16) / 16;
      const name = `${unten}:${misch}`;
      if (name === gemalt) return;
      gemalt = name;
      stift!.globalAlpha = 1;
      stift!.drawImage(a, 0, 0);
      if (b && misch > 0) {
        stift!.globalAlpha = misch;
        stift!.drawImage(b, 0, 0);
      }
    } else {
      // Noch nicht alles geladen: das nächste vorhandene Bild zeigen.
      let nah = -1;
      for (const i of fertig.keys()) if (nah < 0 || Math.abs(i - stelle) < Math.abs(nah - stelle)) nah = i;
      const name = `${nah}:0`;
      if (nah < 0 || name === gemalt) return;
      gemalt = name;
      stift!.globalAlpha = 1;
      stift!.drawImage(fertig.get(nah)!, 0, 0);
    }
    buehne.dataset.laeuft = "";
  }

  function takt(jetzt: number) {
    lauf = 0;
    lade();
    const p = anteil();
    // Steht das Scrollen, steht ein ganzes Bild. Sonst lägen zwei Bilder halb übereinander und Personen hätten einen Schatten.
    const ziel = Math.round(p * (BILDER - 1));
    if (stelle < 0) stelle = ziel;
    // Zeitbasiert nachziehen: gleich schnell bei 30, 60 und 120 Bildern in der Sekunde.
    const dt = zuletzt ? Math.min(jetzt - zuletzt, 100) : 16;
    zuletzt = jetzt;
    stelle += (ziel - stelle) * (1 - Math.exp(-dt / 90));
    if (Math.abs(ziel - stelle) < 0.03) stelle = ziel;
    male();
    melde(stelle / (BILDER - 1));
    const mitte = Math.round(stelle);
    for (const [i, bild] of fertig) {
      if (Math.abs(i - mitte) > satz.fenster + 2) {
        bild.close();
        fertig.delete(i);
      }
    }
    for (let d = 0; d <= satz.fenster; d++) {
      const vor = ziel >= stelle ? 1 : -1;
      entpacke(mitte + d * vor);
      entpacke(mitte - d * vor);
    }
    // Ist in der Nähe noch nichts da, hilft das nächste geladene Bild.
    if (!fertig.size && !inArbeit.size) {
      let nah = -1;
      roh.forEach((b, i) => {
        if (b && (nah < 0 || Math.abs(i - mitte) < Math.abs(nah - mitte))) nah = i;
      });
      if (nah >= 0) entpacke(nah);
    }
    if (stelle !== ziel) zeichne();
    else zuletzt = 0;
  }

  function zeichne() {
    if (!lauf && !aus) lauf = requestAnimationFrame(takt);
  }

  lade();
  zeichne();
  return {
    zeichne,
    ende() {
      aus = true;
      cancelAnimationFrame(lauf);
      fertig.forEach((b) => b.close());
      fertig.clear();
      delete buehne.dataset.laeuft;
    },
  };
}

/**
 * Kamerafahrt durch ein Haus, die am Scrollen hängt: runter fährt sie vorwärts, hoch rückwärts.
 * Gescrollt wird ganz normal, nur die Bühne bleibt so lange stehen. Danach beginnt die Seite.
 * Der Film ist mit KI erstellt, der Hinweis dazu bleibt sichtbar. Ohne Bewegung steht nur das erste Bild.
 */
export function Startfilm({ children }: { children: ReactNode }) {
  const [lauf, setLauf] = useState(false);
  /** Datensparen ist an oder der Browser ist zu alt. Dann bleibt es beim Standbild. */
  const [standbild, setStandbild] = useState(false);
  const [hoch, setHoch] = useState(false);
  const [kapitel, setKapitel] = useState(0);
  const [fertig, setFertig] = useState(false);
  const abschnitt = useRef<HTMLElement>(null);
  const buehne = useRef<HTMLDivElement>(null);
  const leinwand = useRef<HTMLCanvasElement>(null);
  const balken = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hochkant = window.matchMedia("(orientation: portrait)");
    const sparen = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const lesen = () => {
      const geht = !sparen && typeof createImageBitmap === "function";
      setLauf(geht && !ruhig.matches);
      setStandbild(!geht);
      setHoch(hochkant.matches);
    };
    lesen();
    ruhig.addEventListener("change", lesen);
    hochkant.addEventListener("change", lesen);
    return () => {
      ruhig.removeEventListener("change", lesen);
      hochkant.removeEventListener("change", lesen);
    };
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
    if (!el || !buehne.current || !leinwand.current || !lauf) return;
    const s = abspieler(el, buehne.current, leinwand.current, hoch, (p) => {
      const t = p * KAPITEL.length;
      KAPITEL.forEach((_, i) => balken.current[i]?.style.setProperty("scale", `${grenze(t - i)} 1`));
      setKapitel(Math.min(KAPITEL.length - 1, Math.floor(t)));
      setFertig(p > 0.992);
    });
    window.addEventListener("scroll", s.zeichne, { passive: true });
    window.addEventListener("resize", s.zeichne);
    return () => {
      window.removeEventListener("scroll", s.zeichne);
      window.removeEventListener("resize", s.zeichne);
      s.ende();
    };
  }, [lauf, hoch]);

  function springe(i: number) {
    const el = abschnitt.current;
    if (!el || !buehne.current) return;
    const weg = el.offsetHeight - buehne.current.offsetHeight;
    // Ein Stück ins Kapitel hinein, damit man sieht, worum es geht. Im letzten kommt der Rasenmäher erst gegen Ende ganz ins Bild.
    const t = i === 0 ? 0 : i === KAPITEL.length - 1 ? i + 0.85 : i + 0.4;
    window.scrollTo({ top: el.offsetTop + (t / KAPITEL.length) * weg, behavior: "smooth" });
  }

  return (
    <section
      ref={abschnitt}
      className="fahrt"
      data-lauf={lauf || undefined}
      data-standbild={standbild || undefined}
      data-fertig={(lauf && fertig) || undefined}
      aria-labelledby="start-titel"
    >
      <div ref={buehne} className="fahrt__buehne">
        <div className="fahrt__bild">
          <picture>
            <source media="(orientation: portrait)" srcSet={datei(HOCH.ordner, 0)} width={HOCH.breite} height={HOCH.hoehe} />
            <img
              src={datei(QUER.ordner, 0)}
              width={QUER.breite}
              height={QUER.hoehe}
              alt="Ein Bürohaus aus hellem Backstein. Davor reinigt eine Person den Hof mit dem Hochdruckreiniger."
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <canvas ref={leinwand} aria-hidden="true" />
        </div>
        <div className="fahrt__rahmen">
          <div className="fahrt__oben">
            {/* Link und Leiste stehen von Anfang an im Aufbau, nur unsichtbar. So springt nichts, wenn der Film startet. */}
            <Link href="#nach-film" className="fahrt__weiter" inert={!lauf || fertig}>
              <span>Film überspringen</span>
            </Link>
            <p className="fahrt__hinweis">{lauf ? "Film mit KI erstellt" : "Bild mit KI erstellt"}</p>
          </div>
          <div className="fahrt__unten">
            <div className="fahrt__text">{children}</div>
            <div className="fahrt__leiste" inert={!lauf}>
              <ol className="fahrt__kapitel" aria-label="Kapitel im Film" inert={fertig}>
                {KAPITEL.map((titel, i) => (
                  <li key={titel}>
                    <button type="button" onClick={() => springe(i)} aria-current={i === kapitel ? "step" : undefined}>
                      <span className="fahrt__balken" aria-hidden="true">
                        <span
                          ref={(s) => {
                            balken.current[i] = s;
                          }}
                          style={{ scale: "0 1" } as CSSProperties}
                        />
                      </span>
                      <span className="fahrt__titel">{titel}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <ul className="fahrt__ziele" inert={!fertig}>
                {ZIELE.map((z) => (
                  <li key={z.href}>
                    <Link href={z.href}>{z.text}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
