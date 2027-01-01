import Link from "next/link";
import type { CSSProperties } from "react";
import { grundfarbe } from "@/components/three/grund";
import { SCENES, type SceneId } from "@/components/three/scenes";
import { Bild } from "@/components/ui/Bild";
import { Satz } from "@/components/ui/Satz";
import { getService, type ServiceSlug } from "@/lib/config/services";

/**
 * Alle Leistungen am selben Gebäude. Orange ist die Stelle, an der wir arbeiten.
 * Die regelmäßige Reinigung hat das große Feld, die übrigen Felder sind gleich groß.
 * `blick` sagt, wo im Bild gearbeitet wird. So bleibt die Person auch im kleinen Ausschnitt am Handy zu sehen.
 * `mehr` verlinkt die Seiten, die zu diesem Feld gehören.
 */
const FELDER: { slug: ServiceSlug; scene: SceneId; blick: string; mehr?: string }[] = [
  {
    slug: "unterhaltsreinigung",
    scene: "objekt-unterhalt",
    blick: "60%",
    mehr: "Zum Beispiel [Büroreinigung](/zielgruppen/buero-gewerbe) und [Praxisreinigung](/zielgruppen/praxen-gesundheitswesen).",
  },
  { slug: "treppenhausreinigung", scene: "objekt-treppenhaus", blick: "46%" },
  { slug: "fenster-glasreinigung", scene: "objekt-fenster", blick: "38%" },
  { slug: "grundreinigung", scene: "objekt-grund", blick: "46%" },
  { slug: "gruenanlagenpflege", scene: "objekt-gruen", blick: "56%" },
  { slug: "hausmeisterservice", scene: "objekt-hausmeister", blick: "40%" },
  { slug: "raffstore-lamellenreinigung", scene: "objekt-lamellen", blick: "36%" },
  { slug: "fassadenreinigung", scene: "objekt-fassade", blick: "47%" },
  { slug: "entruempelung", scene: "objekt-raeumen", blick: "34%" },
];

export function Angebot() {
  return (
    <section className="abschnitt" aria-labelledby="leistungen">
      <div className="wrap">
        <div className="mb-8 grid gap-x-6 gap-y-4 lg:mb-12 lg:grid-cols-12 lg:items-end">
          <h2 id="leistungen" className="type-gross lg:col-span-7">
            Unsere Leistungen
          </h2>
          <p className="max-w-[30rem] lg:col-span-5 lg:col-start-8">Wählen Sie eine Leistung oder verbinden Sie mehrere. Orange zeigt, wo wir arbeiten.</p>
        </div>
        <ul className="felder">
          {FELDER.map(({ slug, scene, blick, mehr }) => {
            const s = getService(slug);
            return (
              <li key={slug} className="feld" style={{ "--grund": grundfarbe(scene) } as CSSProperties}>
                <div className="feld__bild">
                  <Bild
                    src={SCENES[scene].poster}
                    alt=""
                    sizes={mehr ? "(min-width: 64rem) 42rem, 100vw" : "(min-width: 64rem) 21rem, (min-width: 40rem) 50vw, 8rem"}
                    style={{ objectPosition: `${blick} 50%` }}
                  />
                </div>
                <div className="feld__text">
                  <h3>
                    <Link href={`/leistungen/${slug}`} className="feld__link">
                      {s.title}
                    </Link>
                  </h3>
                  <p>{s.line}.</p>
                  {mehr ? (
                    <p className="feld__mehr">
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
