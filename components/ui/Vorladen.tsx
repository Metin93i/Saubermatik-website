"use client";

import { preload } from "react-dom";

/**
 * Lädt das wichtigste Bild der Seite mit Vorrang.
 * Der Baustein läuft im Browser, damit das erst beim Öffnen der Seite passiert. Sonst würde schon ein sichtbarer Link
 * das Bild der verlinkten Seite holen.
 */
export function Vorladen({ src, srcSet, sizes }: { src: string; srcSet: string; sizes: string }) {
  preload(src, { as: "image", type: "image/avif", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" });
  return null;
}
