import Link from "next/link";
import { SITE_GOOGLE } from "@/lib/config/site";

const FAKTEN: readonly { term: string; text: string }[] = [
  { term: "Vertretung", text: "Vor dem Start halten wir schriftlich fest, wie es bei Urlaub oder Krankheit weitergeht." },
  { term: "Nachweis", text: "Auf Wunsch ein Protokoll als PDF. Den Umfang legen wir je Objekt fest." },
  { term: "Höhenarbeit", text: "Geschult nach DGUV\u00a0112-\u2060198/199." },
  { term: "Handwerkskammer", text: "Mitglied der Handwerkskammer Reutlingen." },
];

const LINK = "inline-flex min-h-11 items-center font-semibold text-weiss underline decoration-[1.5px] underline-offset-4 hover:decoration-[3px]";

/** Überprüfbare Angaben zum Betrieb. Nur, was stimmt. Sitz, Zeiten und Antwort stehen schon an anderen Stellen der Seite. */
export function Kurzprofil() {
  return (
    <section className="abschnitt profil auf-dunkel bg-kohle text-kohle-text" aria-labelledby="kurzprofil">
      <div className="wrap">
        <div className="grid gap-x-6 gap-y-6 lg:grid-cols-12 lg:items-end">
          <h2 id="kurzprofil" className="type-gross text-weiss lg:col-span-7">
            Reinigungsfirma aus Meßstetten
          </h2>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-weiss">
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
          </div>
        </div>
        <dl>
          {FAKTEN.map((f) => (
            <div key={f.term}>
              <dt>{f.term}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
