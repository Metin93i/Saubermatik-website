import { Galerie } from "@/components/ui/Galerie";

/** Echte Aufnahmen von Einsätzen. */
export function Einblicke() {
  return (
    <section className="abschnitt" aria-labelledby="einblicke">
      <div className="wrap">
        <h2 id="einblicke">So sieht unsere Arbeit aus</h2>
        <p className="mt-4 mb-9 max-w-[34rem] lg:mb-12">Raffstores, Glas und Grünpflege. Alle Aufnahmen stammen von unseren Einsätzen.</p>
        <Galerie
          film
          photos={["raffstoreEinsatz", "raffstoreLamellen", "glasStange", "raffstoreBuero", "fensterfront", "rasenpflege", "raffstoreTropfen"]}
        />
      </div>
    </section>
  );
}
