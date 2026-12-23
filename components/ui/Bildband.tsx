import type { CSSProperties } from "react";
import { grundfarbe } from "@/components/three/grund";
import { SCENES } from "@/components/three/scenes";
import { Bild } from "@/components/ui/Bild";
import type { Ansicht } from "@/content/types";
import { PHOTOS } from "@/lib/config/photos";

/** Bild über die volle Breite, ohne Schrift. Eine Pause in langen Seiten. Der Abzieher wischt es beim Scrollen klar. */
export function Bildband({ bild }: { bild: Ansicht }) {
  const { src, alt, grund } =
    "scene" in bild ? { src: SCENES[bild.scene].poster, alt: SCENES[bild.scene].alt, grund: grundfarbe(bild.scene) } : { ...PHOTOS[bild.photo], grund: undefined };
  return (
    <div className="bildband wisch" style={{ "--grund": grund } as CSSProperties}>
      <Bild src={src} alt={alt} sizes="100vw" style={{ objectPosition: bild.position }} />
    </div>
  );
}
