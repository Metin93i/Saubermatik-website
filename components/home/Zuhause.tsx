import { Button } from "@/components/ui/Button";
import { Zeilen } from "@/components/ui/Zeilen";
import { whatsappHref } from "@/lib/phone";

/** Privatleute sollen sofort sehen, dass sie gemeint sind. Nur Leistungen, die es für Privathäuser auf den Leistungsseiten gibt. */
const LEISTUNGEN = [
  { href: "/leistungen/fenster-glasreinigung", title: "Fenster putzen", line: "Innen und außen, auf Wunsch mit Rahmen." },
  { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstores und Jalousien", line: "Mit weichen Bürsten, ohne Hochdruck." },
  { href: "/leistungen/grundreinigung", title: "Reinigung beim Umzug", line: "Vor dem Einzug oder nach dem Auszug." },
  { href: "/leistungen/entruempelung", title: "Entrümpelung", line: "Haus, Wohnung, Keller oder Garage." },
];

export function Zuhause() {
  return (
    <section className="abschnitt bg-weiss" aria-labelledby="zuhause">
      <div className="wrap grid gap-x-6 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pr-10">
          <h2 id="zuhause">Auch für Ihr Zuhause</h2>
          <p className="mt-4 max-w-[32rem]">Sie wohnen im eigenen Haus oder zur Miete? Wir kommen auch zu Ihnen. Besichtigung und Angebot sind kostenlos.</p>
          <p className="mt-4 max-w-[32rem]">Einen Teil der Arbeitskosten können Sie oft von der Steuer absetzen.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={whatsappHref("Guten Tag, ich möchte eine Reinigung für mein Zuhause anfragen.")} variant="linie">
              Foto per WhatsApp schicken
            </Button>
            <Button href="/zielgruppen/privathaushalte" variant="linie">
              Mehr für Privatleute
            </Button>
          </div>
        </div>
        <Zeilen items={LEISTUNGEN} className="lg:col-span-7 lg:col-start-6" />
      </div>
    </section>
  );
}
