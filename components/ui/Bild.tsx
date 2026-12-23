import type { ComponentPropsWithoutRef } from "react";
import { preload } from "react-dom";
import BILDER from "@/lib/config/bilder.json";

export type BildSrc = keyof typeof BILDER;

type Props = Omit<ComponentPropsWithoutRef<"img">, "src" | "srcSet" | "sizes" | "width" | "height" | "alt"> & {
  /** Originaldatei unter public/. Die Größen baut scripts/bilder.mjs. */
  src: BildSrc;
  alt: string;
  /** Breite im Layout. Danach wählt der Browser die passende Datei. */
  sizes: string;
  /** Wichtigstes Bild der Seite: lädt sofort und mit Vorrang. */
  vorrang?: boolean;
};

/** Bild in fertigen Größen. Moderne Browser bekommen AVIF, ältere WebP. */
export function Bild({ src, alt, sizes, vorrang = false, loading = vorrang ? "eager" : "lazy", ...rest }: Props) {
  const { name, width, height, avif, webp } = BILDER[src];
  const srcSet = avif.map((breite) => `/bild/${name}-${breite}.avif ${breite}w`).join(", ");
  const ersatz = `/bild/${name}-${webp}.webp`;
  if (vorrang) preload(ersatz, { as: "image", type: "image/avif", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" });
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet} sizes={sizes} />
      <img
        loading={loading}
        decoding="async"
        fetchPriority={vorrang ? "high" : undefined}
        width={width}
        height={height}
        alt={alt}
        src={ersatz}
        {...rest}
      />
    </picture>
  );
}
