import type { CityContent } from "@/content/types";
import { REGELN_STAND } from "./raeumregeln";

export const sigmaringen: CityContent = {
  slug: "sigmaringen",
  path: "/standorte/sigmaringen",
  line: "Kernstadt an der Donau und fünf Ortsteile.",
  meta: {
    title: "Gebäudereinigung Sigmaringen: Büro, WEG, Glas",
    description:
      "Gebäudereinigung in Sigmaringen und fünf Ortsteilen: Büro, Praxis, Treppenhaus, Fenster und Grünpflege. Betrieb aus Meßstetten, Angebot kostenlos.",
  },
  crumb: "Sigmaringen",
  h1: "Gebäudereinigung in Sigmaringen",
  lead:
    "Saubermatik Reinigungsservice reinigt Büros, Praxen und Treppenhäuser in Sigmaringen und den fünf Ortsteilen. Auch Fenster, Raffstores, Hausmeisterservice und Gartenpflege übernehmen wir.",
  bild: { karte: "sigmaringen" },
  bewertung: true,
  facts: [
    { term: "Wo", text: "Kernstadt und fünf Ortsteile" },
    { term: "Regelmäßig", text: "Büro, Praxis, Treppenhaus und Hausmeister" },
    { term: "Einzeln", text: "Glas, Raffstore, Fassade und Grundreinigung" },
    { term: "Betrieb", text: "Aus der Region, Sitz in Meßstetten" },
  ],
  sections: [
    {
      id: "leistungen",
      title: "Was wir in Sigmaringen übernehmen",
      blocks: [
        {
          kind: "links",
          items: [
            { href: "/zielgruppen/buero-gewerbe", title: "Büroreinigung", line: "Büro, Kanzlei und Gewerbe nach festem Plan." },
            { href: "/leistungen/treppenhausreinigung", title: "Treppenhaus", line: "Jede Woche oder alle zwei Wochen." },
            { href: "/leistungen/hausmeisterservice", title: "Hausmeisterservice", line: "Kontrollgänge, Mülltonnen und kleine Arbeiten." },
            { href: "/leistungen/fenster-glasreinigung", title: "Fenster und Glas", line: "Auch in der Höhe, auf Wunsch mit Rahmen." },
          ],
        },
        {
          kind: "text",
          text: "Die regelmäßige Reinigung heißt auch [Unterhaltsreinigung](/leistungen/unterhaltsreinigung). Für Praxen gibt es eine eigene Seite zur [Praxisreinigung](/zielgruppen/praxen-gesundheitswesen). Dazu kommen [Raffstore-Reinigung](/leistungen/raffstore-lamellenreinigung), [Fassadenreinigung](/leistungen/fassadenreinigung), [Grundreinigung](/leistungen/grundreinigung), [Gartenpflege](/leistungen/gruenanlagenpflege) und [Entrümpelung](/leistungen/entruempelung).",
        },
      ],
    },
    {
      id: "frost",
      title: "Rund 120 Tage Frost im Jahr",
      blocks: [
        {
          kind: "text",
          text: "An der Wetterstation in Laiz gab es im Mittel der Jahre 1991 bis 2020 rund 120 Frosttage im Jahr. An einem Frosttag sinkt die Temperatur unter null Grad. Für ein Gebäude heißt das:",
        },
        {
          kind: "liste",
          items: [
            "Glätte gibt es auch ohne Schnee. Der Weg zum Eingang braucht dann Splitt.",
            "Splitt und Nässe wandern ins Haus. Eine Matte im Eingang und häufigeres Wischen schonen den Boden.",
            "Im Frühjahr muss der Splitt wieder weg. Das planen wir gleich mit ein.",
          ],
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [
            {
              href: "https://www.dwd.de/DE/leistungen/klimadatendeutschland/mittelwerte/frosttage_9120_SV_html.html?view=nasPublication&nn=16102",
              title: "Deutscher Wetterdienst: Frosttage, Mittelwerte 1991 bis 2020",
            },
          ],
        },
      ],
    },
    {
      id: "tonnen",
      title: "Mülltonnen: Um 6 Uhr müssen sie draußen stehen",
      blocks: [
        {
          kind: "text",
          text: [
            "Im Landkreis Sigmaringen müssen die Tonnen am Abfuhrtag bis 6 Uhr bereitstehen. Frühestens dürfen sie am Vorabend hinaus. Nach der Leerung sind sie sofort wieder wegzuräumen.",
            "Gibt es im Haus keinen Hausmeister, können wir das übernehmen. Im [Hausmeisterservice](/leistungen/hausmeisterservice) stellen wir die Tonnen hinaus und wieder zurück.",
          ],
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [{ href: "https://www.landkreis-sigmaringen.de/abfallwesen/Was-entsorge-ich-wie/Hausmuell", title: "Landkreis Sigmaringen: Hausmüll" }],
        },
      ],
    },
  ],
  faq: [
    {
      question: "In welchen Ortsteilen von Sigmaringen arbeiten Sie?",
      answer: "In der Kernstadt und in Gutenstein, Jungnau, Laiz, Oberschmeien und Unterschmeien.",
    },
    {
      question: "Reicht eine Reinigung alle zwei Wochen?",
      answer: "Im Treppenhaus oft ja. Büros und Praxen reinigen wir meist öfter. Nach der kostenlosen Besichtigung schlagen wir einen Abstand vor.",
    },
    {
      question: "Kann ich Sie auch für meine Wohnung beauftragen?",
      answer: "Ja, zum Beispiel für eine Grundreinigung vor dem Einzug oder nach dem Auszug. Auch Fenster und Entrümpelung übernehmen wir. Mehr steht auf der Seite [Privathaushalte](/zielgruppen/privathaushalte).",
    },
    {
      question: "Kümmern Sie sich auch um Laub und Hecken?",
      answer:
        "Ja. An Wohnanlagen, Mehrfamilienhäusern und Firmengebäuden übernehmen wir Laub, Rasen, Hecken und die Wege am Haus. Was dazugehört, steht vorher im Angebot.",
    },
  ],
  related: {
    items: [
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Treppenhaus, Hausmeisterservice und Grünpflege von einem Betrieb." },
      { href: "/leistungen/gruenanlagenpflege", title: "Gartenpflege und Grünanlagenpflege", line: "Rasen, Hecken, Beete und Wege, mit festem Jahresplan." },
      { href: "/wissen/kosten-bueroreinigung", title: "Ratgeber: Was kostet eine Büroreinigung?", line: "Rechenbeispiel mit Marktwerten und Quellen." },
    ],
  },
  cta: { title: "Um welches Haus in Sigmaringen geht es?", text: "Schreiben Sie uns kurz, was zu tun ist. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2027-01-01",
};
