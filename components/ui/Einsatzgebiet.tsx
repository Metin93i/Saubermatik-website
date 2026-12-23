import Link from "next/link";
import { Gebietskarte } from "@/components/ui/Gebietskarte";
import { PROJECT_CITIES, REGULAR_CITIES, type City, type CitySlug } from "@/lib/config/cities";
import "./einsatzgebiet.css";

function Orte({ cities, here }: { cities: readonly City[]; here?: CitySlug }) {
  return (
    <ul className="gebiet__orte">
      {cities.map((c) => (
        <li key={c.slug}>
          {c.page && c.slug !== here ? (
            <Link href={`/standorte/${c.slug}`} className="link">
              {c.name}
            </Link>
          ) : (
            c.name
          )}
        </li>
      ))}
    </ul>
  );
}

/** Text und Ortslisten links, die Karte rechts im Fenster. Gleicher Aufbau wie der Rundgang am Modell. */
export function Einsatzgebiet({ highlight, title = "Zollernalbkreis und Nachbarschaft" }: { highlight?: CitySlug; title?: string }) {
  return (
    <section className="gebiet" aria-labelledby="gebiet">
      <div className="gebiet__text">
        <h2 id="gebiet">{title}</h2>
        <h3 className="mt-9">Regelmäßige Reinigung</h3>
        <Orte cities={REGULAR_CITIES} here={highlight} />
        <h3 className="mt-8">Einzelne Aufträge</h3>
        <p className="mt-1 text-grau">Zum Beispiel Glas, Raffstore, Fassade oder Grundreinigung.</p>
        <Orte cities={PROJECT_CITIES} here={highlight} />
        <p className="mt-8 max-w-[30rem]">
          Ihr Ort steht nicht dabei?{" "}
          <Link href="/kontakt#kontakt-anfrage" className="link">
            Fragen Sie uns
          </Link>
          , wir sagen Ihnen ehrlich, ob es passt.
        </p>
      </div>
      <div className="gebiet__karte">
        <Gebietskarte highlight={highlight} />
      </div>
    </section>
  );
}
