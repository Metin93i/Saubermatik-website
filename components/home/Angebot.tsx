import Link from "next/link";
import { Bild } from "@/components/ui/Bild";
import { Satz } from "@/components/ui/Satz";
import { MODELLE, modellFeld, type ModellId } from "@/lib/config/modelle";
import { getService, type ServiceSlug } from "@/lib/config/services";

/**
 * Alle Leistungen als 3D-Modell am selben Gebäude.
 * Die regelmäßige Reinigung hat das große Feld, die übrigen Felder sind gleich groß.
 * `mehr` verlinkt die Seiten, die zu diesem Feld gehören.
 */
const FELDER: { slug: ServiceSlug; modell: ModellId; mehr?: string }[] = [
  {
    slug: "unterhaltsreinigung",
    modell: "buero",
    mehr: "Mehr dazu: [Büroreinigung](/zielgruppen/buero-gewerbe) und [Praxisreinigung](/zielgruppen/praxen-gesundheitswesen).",
  },
  { slug: "treppenhausreinigung", modell: "treppenhaus" },
  { slug: "fenster-glasreinigung", modell: "fenster" },
  { slug: "grundreinigung", modell: "grund" },
  { slug: "gruenanlagenpflege", modell: "gruen" },
  { slug: "hausmeisterservice", modell: "hausmeister" },
  { slug: "raffstore-lamellenreinigung", modell: "lamellen" },
  { slug: "fassadenreinigung", modell: "fassade" },
  { slug: "entruempelung", modell: "raeumen" },
];

export function Angebot() {
  return (
    <section className="abschnitt" aria-labelledby="leistungen">
      <div className="wrap">
        <div className="mb-8 grid gap-x-6 gap-y-4 lg:mb-12 lg:grid-cols-12 lg:items-end">
          <h2 id="leistungen" className="type-gross lg:col-span-7">
            Unsere Leistungen
          </h2>
          <p className="max-w-[30rem] lg:col-span-5 lg:col-start-8">Wählen Sie eine Leistung oder verbinden Sie mehrere. Orange zeigt, wo wir arbeiten. Die Bilder sind 3D-Modelle, mit KI erstellt.</p>
        </div>
        <ul className="felder">
          {FELDER.map(({ slug, modell, mehr }) => {
            const s = getService(slug);
            return (
              <li key={slug} className="kachel">
                <div className="kachel__bild">
                  <Bild
                    src={MODELLE[modell].src}
                    alt=""
                    sizes={mehr ? "(min-width: 64rem) 42rem, 100vw" : "(min-width: 64rem) 24rem, (min-width: 40rem) 50vw, 24rem"}
                    style={modellFeld(modell)}
                  />
                </div>
                <div className="kachel__text durchzug">
                  <h3>
                    <Link href={`/leistungen/${slug}`} className="kachel__link">
                      {s.title}
                    </Link>
                  </h3>
                  <p>{s.line}.</p>
                  {mehr ? (
                    <p className="kachel__mehr">
                      <Satz>{mehr}</Satz>
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-8">
          <Link href="/leistungen" className="link font-semibold">
            Alle Leistungen im Überblick
          </Link>
        </p>
      </div>
    </section>
  );
}
