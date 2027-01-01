"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Bild, type BildSrc } from "@/components/ui/Bild";

const KAPITEL: readonly { titel: string; src: BildSrc; video: string; alt: string; ausschnitt: string }[] = [
  { titel: "Büro", src: "/images/ki-buero.jpg", video: "/video/film-buero.mp4", alt: "Eine Person wischt den Boden einer hellen Eingangshalle.", ausschnitt: "72% 8%" },
  { titel: "Treppenhaus", src: "/images/ki-treppe.jpg", video: "/video/film-treppe.mp4", alt: "Eine Person wischt die Steintreppe in einem Treppenhaus.", ausschnitt: "72% 0%" },
  { titel: "Fenster", src: "/images/ki-fenster.jpg", video: "/video/film-fenster.mp4", alt: "Eine Person reinigt Fenster eines Bürohauses mit einer langen Stange.", ausschnitt: "38% 35%" },
  { titel: "Grundreinigung", src: "/images/ki-grund.jpg", video: "/video/film-grund.mp4", alt: "Eine Person reinigt einen Steinboden mit einer Bodenmaschine.", ausschnitt: "55% 0%" },
  { titel: "Bauendreinigung", src: "/images/ki-bau.jpg", video: "/video/film-bau.mp4", alt: "Eine Person saugt den Boden einer neu gebauten Wohnung.", ausschnitt: "35% 60%" },
  { titel: "Außenanlagen", src: "/images/ki-garten.jpg", video: "/video/film-garten.mp4", alt: "Eine Person schneidet eine Hecke vor einem Bürohaus.", ausschnitt: "82% 72%" },
  { titel: "Winterdienst", src: "/images/ki-winter.jpg", video: "/video/film-winter.mp4", alt: "Eine Person räumt Schnee vom Weg zu einem Bürohaus.", ausschnitt: "47% 55%" },
  { titel: "Saubermatik", src: "/images/ki-modell.jpg", video: "/video/film-modell.mp4", alt: "Modell eines Bürohauses mit dem Schild Saubermatik, an dem kleine Figuren reinigen und die Hecke schneiden.", ausschnitt: "48% 60%" },
];

/**
 * Großer Film oben auf der Startseite: ein Kapitel je Leistung.
 * Die Videos sind mit KI erstellt, der Hinweis dazu bleibt sichtbar. Unter jedem Video liegt sein erstes Bild,
 * damit auch ohne Wiedergabe (weniger Bewegung, Stromsparmodus) nichts fehlt.
 */
export function Startfilm() {
  const [aktiv, setAktiv] = useState(0);
  // Das Kapitel davor bleibt liegen, während das neue darüber „gewischt“ wird.
  const [vorher, setVorher] = useState<number | null>(null);
  const [halt, setHalt] = useState(false);
  const [sichtbar, setSichtbar] = useState(true);
  const [ruhig, setRuhig] = useState(true);
  const [stand, setStand] = useState(0);
  const film = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const frage = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lesen = () => setRuhig(frage.matches);
    lesen();
    frage.addEventListener("change", lesen);
    const io = new IntersectionObserver(([e]) => setSichtbar(e.isIntersecting), { threshold: 0.2 });
    if (film.current) io.observe(film.current);
    return () => {
      frage.removeEventListener("change", lesen);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === aktiv && !halt && sichtbar && !ruhig) {
        v.muted = true;
        v.play().catch(() => undefined);
      } else v.pause();
    });
  }, [aktiv, halt, sichtbar, ruhig]);

  function zeige(i: number) {
    const v = videos.current[i];
    if (v) v.currentTime = 0;
    setStand(0);
    if (i !== aktiv) setVorher(aktiv);
    setAktiv(i);
  }

  return (
    <div className="film" ref={film}>
      {KAPITEL.map((k, i) => (
        <div key={k.src} className="film__bild" data-aktiv={i === aktiv || undefined} data-vorher={i === vorher || undefined} data-wisch={(i === aktiv && vorher !== null) || undefined} aria-hidden={i !== aktiv} style={{ "--ausschnitt": k.ausschnitt } as CSSProperties}>
          <Bild src={k.src} alt={k.alt} sizes="100vw" vorrang={i === 0} />
          {ruhig ? null : (
            <video
              ref={(v) => {
                videos.current[i] = v;
              }}
              src={k.video}
              muted
              playsInline
              preload={i === aktiv ? "auto" : "none"}
              aria-hidden="true"
              onPlaying={(e) => e.currentTarget.setAttribute("data-laeuft", "")}
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (i === aktiv && v.duration) setStand(v.currentTime / v.duration);
              }}
              onEnded={() => zeige((i + 1) % KAPITEL.length)}
            />
          )}
        </div>
      ))}
      {vorher === null ? null : <span key={aktiv} className="film__wischer" aria-hidden="true" />}
      <p className="film__hinweis">{ruhig ? "Bilder" : "Videos"} mit KI erstellt</p>
      <div className="film__leiste">
        {KAPITEL.map((k, i) => (
          <button key={k.src} type="button" className="film__kapitel" aria-pressed={i === aktiv} onClick={() => zeige(i)}>
            <span className="film__balken">
              {i === aktiv ? <span style={{ width: `${(ruhig ? 1 : stand) * 100}%` }} /> : null}
            </span>
            <span className="film__titel">{k.titel}</span>
          </button>
        ))}
        <p className="film__name" aria-hidden="true">{KAPITEL[aktiv].titel}</p>
        <button type="button" className="film__halt" onClick={() => setHalt((h) => !h)}>
          {halt ? "Abspielen" : "Anhalten"}
        </button>
      </div>
    </div>
  );
}
