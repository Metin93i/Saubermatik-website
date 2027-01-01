import Link from "next/link";
import { Bild } from "@/components/ui/Bild";
import { PHOTOS } from "@/lib/config/photos";
import { SITE_GOOGLE } from "@/lib/config/site";

const FAKTEN: readonly { term: string; text: string }[] = [
  { term: "Vertretung", text: "Vor dem Start halten wir schriftlich fest, wie es bei Urlaub oder Krankheit weitergeht." },
  { term: "Nachweis", text: "Auf Wunsch ein Protokoll als PDF. Den Umfang legen wir je Objekt fest." },
  { term: "Höhenarbeit", text: "Geschult nach DGUV\u00a0112-\u2060198/199." },
  { term: "Handwerkskammer", text: "Mitglied der Handwerkskammer Reutlingen." },
];

const LINK = "inline-flex min-h-11 items-center font-semibold text-weiss underline decoration-[1.5px] underline-offset-4 hover:decoration-[3px]";

/** Überprüfbare Angaben zum Betrieb und ein echtes Foto. Nur, was stimmt. Sitz, Zeiten und Antwort stehen schon an anderen Stellen der Seite. */
export function Kurzprofil() {
  const foto = PHOTOS.fensterfront;
  return (
    <section className="abschnitt profil auf-dunkel bg-kohle text-kohle-text" aria-labelledby="kurzprofil">
      <div className="wrap profil__raster">
        <div>
          <h2 id="kurzprofil" className="type-gross text-weiss">
            Reinigungsfirma aus Meßstetten
          </h2>
          <p className="mt-6 max-w-[42rem] text-weiss">
            Saubermatik Reinigungsservice reinigt Büros, Praxen, Treppenhäuser, Fenster und Raffstores im Zollernalbkreis und in der Umgebung, von Rottweil und Tuttlingen bis Tübingen und Sigmaringen. Dazu kommen Hausmeisterservice und Gartenpflege.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6">
            <Link href="/ueber-uns" className={LINK}>
              Mehr über Saubermatik
            </Link>
            <a href={SITE_GOOGLE} target="_blank" rel="noopener noreferrer" className={LINK}>
              Bewertungen bei Google
            </a>
          </p>
          <dl>
            {FAKTEN.map((f) => (
              <div key={f.term}>
                <dt>{f.term}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure>
          <Bild src={foto.src} alt={foto.alt} sizes="(min-width: 64rem) 26rem, (min-width: 40rem) 24rem, 100vw" />
          <figcaption>Echtes Foto: {foto.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
