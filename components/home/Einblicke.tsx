import { Bild } from "@/components/ui/Bild";
import { PHOTOS, type PhotoId } from "@/lib/config/photos";

const FOTOS: readonly PhotoId[] = ["glasfassade", "glasStange", "raffstoreEinsatz", "gruenpflege", "fensterfront", "rasenpflege"];

/** Echte Aufnahmen von Einsätzen in ihrem eigenen Format. Die Reihe lässt sich zur Seite wischen oder mit den Pfeiltasten bewegen. */
export function Einblicke() {
  return (
    <section className="abschnitt" aria-labelledby="einblicke">
      <div className="wrap">
        <h2 id="einblicke">So sieht unsere Arbeit aus</h2>
        <p className="mt-4 max-w-[34rem]">Alle Aufnahmen stammen von unseren Einsätzen.</p>
      </div>
      <ul className="reihe" tabIndex={0} aria-label="Fotos von unseren Einsätzen">
        {FOTOS.map((id) => {
          const p = PHOTOS[id];
          return (
            <li key={id}>
              <figure>
                <Bild src={p.src} alt={p.alt} sizes="(min-width: 64rem) 32rem, 80vw" style={{ aspectRatio: `${p.width} / ${p.height}` }} />
                <figcaption className="type-klein mt-3 text-grau">{p.caption}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
