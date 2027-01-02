import { Bild } from "@/components/ui/Bild";
import { PHOTOS, type PhotoId } from "@/lib/config/photos";

type Props = {
  /** Zwei bis vier Fotos. Das erste ist am Handy groß. */
  photos: readonly PhotoId[];
  /** Kennung der Überschrift. Ohne sie steht über der Reihe eine eigene Zeile. Sie sagt, dass die Fotos echt sind. */
  labelledBy?: string;
};

/** Welcher Ausschnitt im Band zu sehen ist. Ohne Eintrag die Mitte. Bei der Glasfassade sollen Person und Bürste zu sehen sein. */
const AUSSCHNITT: Partial<Record<PhotoId, string>> = { glasfassade: "50% 70%" };

const format = (id: PhotoId) => PHOTOS[id].width / PHOTOS[id].height;

/** Echte Fotos von Einsätzen als Band. Alle sind sofort zu sehen, niemand muss wischen. */
export function Fotoreihe({ photos, labelledBy }: Props) {
  const summe = photos.reduce((s, id) => s + format(id), 0);
  const reihe = (
    <ul className="fotoreihe" data-n={photos.length} aria-labelledby={labelledBy ?? "echte-fotos"}>
      {photos.map((id, i) => {
        const p = PHOTOS[id];
        // Ab 40rem stehen alle in einer Zeile, jedes so breit, wie es sein Format verlangt. Der Aufschlag deckt Fotos, die höher sind als das Band.
        const anteil = Math.ceil((105 * format(id)) / summe);
        const zeile = photos.length === 2 ? `min(${anteil}vw, ${Math.ceil(0.84 * anteil)}rem)` : `${anteil}vw`;
        return (
          <li key={id} style={{ flexGrow: format(id) }}>
            <figure>
              <div className="fotoreihe__bild wisch">
                <Bild src={p.src} alt={p.alt} sizes={`(min-width: 40rem) ${zeile}, ${i % 3 === 0 && photos.length > 2 ? 100 : 50}vw`} style={{ objectPosition: AUSSCHNITT[id] }} />
              </div>
              <figcaption>{p.caption}</figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
  if (labelledBy) return reihe;
  return (
    <div className="fotoband">
      <p id="echte-fotos" className="wrap fotoband__zeile">
        Echte Fotos von unseren Einsätzen
      </p>
      {reihe}
    </div>
  );
}
