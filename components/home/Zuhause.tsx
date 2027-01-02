import Link from "next/link";
import { Bild } from "@/components/ui/Bild";
import { Button } from "@/components/ui/Button";
import { Hinweis3D } from "@/components/ui/Hinweis3D";
import { MODELLE, modellBlick, type ModellId } from "@/lib/config/modelle";
import { REQUEST_HREF } from "@/lib/config/navigation";
import { whatsappHref } from "@/lib/phone";

type Seite = {
  id: string;
  modell: ModellId;
  title: string;
  text: string;
  links: readonly { href: string; title: string; line: string }[];
  knopf: { href: string; title: string };
  mehr: { href: string; title: string };
};

/** Zwei Wege: Privatleute und Betriebe sehen sofort, dass sie gemeint sind. Nur Leistungen, die es auf den Zielseiten gibt. */
const SEITEN: readonly Seite[] = [
  {
    id: "zuhause",
    modell: "raffstore",
    title: "Für Ihr Zuhause",
    text: "Sie wohnen im eigenen Haus oder zur Miete? Wir kommen auch zu Ihnen. Einen Teil der Arbeitskosten können Sie oft von der Steuer absetzen.",
    links: [
      { href: "/leistungen/fenster-glasreinigung", title: "Fenster putzen", line: "Innen und außen, auf Wunsch auch die Raffstores" },
      { href: "/leistungen/gruenanlagenpflege", title: "Garten pflegen", line: "Rasen, Hecken und Laub" },
      { href: "/leistungen/grundreinigung", title: "Reinigung beim Umzug", line: "Vor dem Einzug oder nach dem Auszug" },
      { href: "/leistungen/entruempelung", title: "Entrümpelung", line: "Haus, Wohnung, Keller oder Garage" },
    ],
    knopf: { href: whatsappHref("Guten Tag, ich möchte ein Angebot für mein Zuhause anfragen."), title: "Foto per WhatsApp schicken" },
    mehr: { href: "/zielgruppen/privathaushalte", title: "Mehr für Privatleute" },
  },
  {
    id: "unternehmen",
    modell: "etage",
    title: "Für Ihren Betrieb",
    text: "Wir reinigen nach einem festen Plan, auf Wunsch vor oder nach Ihren Öffnungszeiten. Was dazugehört, steht in einer schriftlichen Liste.",
    links: [
      { href: "/zielgruppen/buero-gewerbe", title: "Büro und Gewerbe", line: "Regelmäßige Reinigung, Glas bei Bedarf dazu" },
      { href: "/zielgruppen/praxen-gesundheitswesen", title: "Praxen und Gesundheitswesen", line: "Nach Ihrem Hygieneplan" },
      { href: "/zielgruppen/hausverwaltungen", title: "Hausverwaltungen und WEG", line: "Treppenhaus, Hausmeister und Grünpflege" },
      { href: "/leistungen/grundreinigung", title: "Bauendreinigung", line: "Nach Neubau, Umbau oder Renovierung" },
    ],
    knopf: { href: REQUEST_HREF, title: "Besichtigung vereinbaren" },
    mehr: { href: "/zielgruppen", title: "Für wen wir arbeiten" },
  },
];

export function Zuhause() {
  return (
    <section className="abschnitt" aria-labelledby="zielgruppen">
      <div className="wrap">
        <h2 id="zielgruppen">Privat oder Betrieb?</h2>
        <div className="wege">
          {SEITEN.map((s) => (
            <section key={s.id} className="weg" aria-labelledby={s.id}>
              <div className="weg__bild">
                <Bild src={MODELLE[s.modell].src} alt="" sizes="(min-width: 64rem) 41rem, 100vw" style={{ objectPosition: modellBlick(s.modell) }} />
                <Hinweis3D />
              </div>
              <h3 id={s.id}>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.links.map((l) => (
                  <li key={l.title}>
                    <Link href={l.href}>
                      <span className="link">{l.title}</span>
                      <small>{l.line}</small>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="weg__knoepfe">
                <Button href={s.knopf.href} variant="tinte">
                  {s.knopf.title}
                </Button>
                <Link href={s.mehr.href} className="link font-semibold">
                  {s.mehr.title}
                </Link>
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
