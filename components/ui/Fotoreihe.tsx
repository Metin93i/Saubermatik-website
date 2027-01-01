import { Bild } from "@/components/ui/Bild";
import { PHOTOS, type PhotoId } from "@/lib/config/photos";

type Props = {
  /** Zwei bis vier Fotos. Das erste ist am Handy groß. */
  photos: readonly PhotoId[];
  /** Kennung der Überschrift. Ohne sie bekommt die Reihe einen eigenen Namen für Screenreader. */
  labelledBy?: string;
  className?: string;
};

/** Echte Fotos von Einsätzen als Band. Alle sind sofort zu sehen, niemand muss wischen. */
export function Fotoreihe({ photos, labelledBy, className = "" }: Props) {
  return (
    <ul className={`fotoreihe ${className}`} data-n={photos.length} aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : "Echte Fotos von unseren Einsätzen"}>
      {photos.map((id, i) => {
        const p = PHOTOS[id];
        return (
          <li key={id} style={{ flexGrow: p.width / p.height }}>
            <figure>
              <div className="fotoreihe__bild wisch">
                <Bild src={p.src} alt={p.alt} sizes={`(min-width: 64rem) ${Math.round(110 / photos.length)}vw, ${i % 3 === 0 && photos.length > 2 ? 100 : 50}vw`} />
              </div>
              <figcaption>{p.caption}</figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
