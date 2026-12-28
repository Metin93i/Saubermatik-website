import Link from "next/link";
import { Bild } from "@/components/ui/Bild";
import { PHOTOS, type PhotoId } from "@/lib/config/photos";
import { getService, type ServiceSlug } from "@/lib/config/services";

/** Alle Leistungen gleich groß. Die regelmäßige Reinigung steht vorne. */
const GRUPPEN: { title: string; text: string; services: ServiceSlug[]; foto?: PhotoId }[] = [
  {
    title: "Büro, Praxis und Treppenhaus",
    text: "Wir reinigen regelmäßig nach einem festen Plan. Dazu Grundreinigung und Bauendreinigung.",
    services: ["unterhaltsreinigung", "treppenhausreinigung", "grundreinigung"],
  },
  {
    title: "Fenster, Raffstore und Fassade",
    text: "Viele Flächen erreichen wir mit der Teleskopstange vom Boden aus.",
    services: ["fenster-glasreinigung", "raffstore-lamellenreinigung", "fassadenreinigung"],
    foto: "glasfassade",
  },
  {
    title: "Außenanlagen, Haus und Winter",
    text: "Wir pflegen Grünflächen, sehen nach dem Haus, räumen und streuen.",
    services: ["gruenanlagenpflege", "hausmeisterservice", "winterdienst", "entruempelung"],
    foto: "gruenpflege",
  },
];

export function Angebot() {
  return (
    <section className="abschnitt" aria-labelledby="leistungen">
      <div className="wrap">
        <h2 id="leistungen" className="mb-9 lg:mb-12">
          Unsere Leistungen
        </h2>
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-3">
          {GRUPPEN.map((g) => (
            <div key={g.title} className="flex flex-col">
              <h3>{g.title}</h3>
              <p className="mt-2">{g.text}</p>
              <ul className="zeilen linie-oben">
                {g.services.map((slug) => {
                  const s = getService(slug);
                  return (
                    <li key={slug}>
                      <Link href={`/leistungen/${slug}`}>
                        <span className="link">{s.title}</span>
                        <small>{s.line}</small>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              {g.foto ? (
                <div className="angebot__foto">
                  <Bild src={PHOTOS[g.foto].src} alt={PHOTOS[g.foto].alt} sizes="(min-width: 64rem) 24rem, 100vw" />
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
