"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Kurzes stummes Video von einem Einsatz, in Schleife.
 * Es läuft nur, wenn es zu sehen ist, und nie von selbst bei „weniger Bewegung“. Anhalten geht immer.
 */
export function Film({ name, label, caption }: { name: string; label: string; caption: string }) {
  const video = useRef<HTMLVideoElement>(null);
  // `null`: Niemand hat gedrückt. Dann entscheidet die Einstellung des Geräts.
  const wunsch = useRef<boolean | null>(null);
  const [laeuft, setLaeuft] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && (wunsch.current ?? !ruhig.matches)) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  function umschalten() {
    const v = video.current;
    if (!v) return;
    wunsch.current = v.paused;
    if (v.paused) v.play().catch(() => undefined);
    else v.pause();
  }

  return (
    <figure>
      <div className="relative">
        <video
          ref={video}
          className="block aspect-3/4 w-full rounded-feld object-cover"
          src={`/video/${name}.mp4`}
          poster={`/video/${name}.webp`}
          muted
          loop
          playsInline
          preload="none"
          aria-label={label}
          onPlay={() => setLaeuft(true)}
          onPause={() => setLaeuft(false)}
        />
        <button type="button" onClick={umschalten} className="type-klein absolute right-2 bottom-2 min-h-11 rounded-ctl bg-weiss px-3 font-semibold text-tinte">
          {laeuft ? "Anhalten" : "Abspielen"}
        </button>
      </div>
      <figcaption className="type-klein mt-3 text-grau">{caption}</figcaption>
    </figure>
  );
}
