import Image from "next/image";
import type { PhotoId } from "@/lib/config/photos";
import { PHOTOS } from "@/lib/config/photos";

type Props = {
  photo: PhotoId;
  /** Breite im Layout, damit der Browser die passende Größe lädt. */
  sizes: string;
  caption?: string | false;
  className?: string;
  priority?: boolean;
  /** Einheitlicher Ausschnitt, wenn mehrere Fotos nebeneinander stehen. */
  ratio?: "3/4";
};

/** Echtes Foto mit sachlicher Bildzeile. Beim Scrollen wischt der Abzieher den Beschlag weg. */
export function Foto({ photo, sizes, caption, className = "", priority = false, ratio }: Props) {
  const p = PHOTOS[photo];
  const text = caption === false ? null : (caption ?? p.caption);
  return (
    <figure className={className}>
      <div className={priority ? undefined : "wisch"}>
        <Image
          src={p.src}
          width={p.width}
          height={p.height}
          alt={p.alt}
          sizes={sizes}
          preload={priority}
          className={`block w-full ${ratio ? "aspect-3/4 object-cover" : "h-auto"}`}
        />
      </div>
      {text ? <figcaption className="type-klein mt-3 text-grau">{text}</figcaption> : null}
    </figure>
  );
}
