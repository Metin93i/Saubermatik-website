import Link from "next/link";
import { Fakten, type Fakt } from "@/components/ui/Fakten";
import { SITE_GOOGLE, SITE_HOURS } from "@/lib/config/site";

const FAKTEN: Fakt[] = [
  { term: "Ansprechpartner", text: "Der Inhaber persönlich, vom Angebot bis zum laufenden Betrieb." },
  { term: "Sitz", text: "Meßstetten auf der Schwäbischen Alb." },
  { term: "Erreichbar", text: `${SITE_HOURS.text}, per Telefon und WhatsApp. Das Formular können Sie jederzeit senden.` },
  { term: "Antwort", text: "In der Regel innerhalb eines Werktags." },
  { term: "Vertretung", text: "Vor dem Start halten wir schriftlich fest, wie es bei Urlaub oder Krankheit weitergeht." },
  { term: "Nachweis", text: "Auf Wunsch ein Protokoll als PDF. Den Umfang legen wir je Objekt fest." },
  { term: "Höhenarbeit", text: "Geschult nach DGUV 112-198/199." },
  { term: "Handwerkskammer", text: "Mitglied der Handwerkskammer Reutlingen." },
];

/** Überprüfbare Angaben zum Betrieb. Nur, was stimmt. */
export function Kurzprofil() {
  return (
    <section className="abschnitt bg-weiss" aria-labelledby="kurzprofil">
      <div className="wrap grid gap-x-6 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pr-10">
          <h2 id="kurzprofil">Ein Betrieb, ein{"\u00a0"}Ansprechpartner</h2>
          <p className="mt-4 max-w-[32rem]">
            Saubermatik ist eine inhabergeführte Reinigungsfirma aus Meßstetten. Wir reinigen für Privatleute und Firmen: Büros, Praxen, Treppenhäuser, Fenster und Raffstores im
            Zollernalbkreis und in der Nachbarschaft, von Rottweil und Tuttlingen bis Tübingen und Sigmaringen. Dazu kommen Hausmeisterservice,
            Gartenpflege und Winterdienst.
          </p>
          <p className="mt-4 max-w-[32rem]">Sie sprechen direkt mit dem Inhaber. Was wir vereinbaren, steht schriftlich im Angebot.</p>
          <p className="mt-4">
            <a href={SITE_GOOGLE} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center font-semibold">
              Bewertungen bei Google ansehen
            </a>
          </p>
          <p className="mt-1">
            <Link href="/ueber-uns" className="link font-semibold">
              Mehr über Saubermatik
            </Link>
          </p>
        </div>
        <Fakten items={FAKTEN} className="lg:col-span-7 lg:col-start-6" />
      </div>
    </section>
  );
}
