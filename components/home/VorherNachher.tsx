import Link from "next/link";
import { Vergleich } from "@/components/ui/Vergleich";

/** Ein Raum vor und nach der Grundreinigung. Der Abzieher läuft mit dem Scrollen. */
export function VorherNachher() {
  return (
    <section className="unterschied" aria-labelledby="unterschied">
      <div className="unterschied__text">
        <h2 id="unterschied">Erst Baustaub, dann bezugsfertig</h2>
        <p className="mt-4">
          Nach einem Umbau liegt Staub auf jedem Zentimeter. Wir reinigen die Räume so gründlich, dass Sie einziehen können. Das Beispiel ist ein 3D-Modell.
        </p>
        <p className="mt-5">
          <Link href="/leistungen/grundreinigung" className="link font-semibold">
            Mehr zur Grundreinigung
          </Link>
        </p>
      </div>
      <Vergleich />
    </section>
  );
}
