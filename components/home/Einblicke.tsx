import Link from "next/link";
import { Fotoreihe } from "@/components/ui/Fotoreihe";

/** Echte Aufnahmen von Einsätzen. Sie stehen gleich nach dem Film, damit jeder sieht: Diese Firma gibt es wirklich. */
export function Einblicke() {
  return (
    <section className="einblicke" aria-labelledby="einblicke">
      <div className="wrap einblicke__kopf">
        <h2 id="einblicke" className="type-gross">
          So sieht unsere Arbeit aus
        </h2>
        <p>
          Das sind echte Fotos von unseren Einsätzen. Mehr über uns lesen Sie unter{" "}
          <Link href="/ueber-uns" className="link">
            Über Saubermatik
          </Link>
          .
        </p>
      </div>
      <Fotoreihe photos={["glasfassade", "raffstoreEinsatz", "glasStange", "rasenpflege"]} labelledBy="einblicke" />
    </section>
  );
}
