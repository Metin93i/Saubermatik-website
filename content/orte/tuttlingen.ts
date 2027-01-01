import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";
import { RAEUMREGELN, REGELN_STAND, REGEL_ZUSATZ } from "./raeumregeln";

export const tuttlingen: CityContent = {
  slug: "tuttlingen",
  path: "/standorte/tuttlingen",
  line: "Mit Möhringen, Nendingen und Eßlingen.",
  meta: {
    title: "Gebäudereinigung Tuttlingen: Büro und Praxis",
    description:
      "Gebäudereinigung in Tuttlingen, Möhringen, Nendingen und Eßlingen: Büro, Praxis, Treppenhaus, Fenster und Grünpflege. Aus Meßstetten, Angebot kostenlos.",
  },
  crumb: "Tuttlingen",
  h1: "Gebäudereinigung in Tuttlingen",
  lead:
    "Saubermatik Reinigungsservice reinigt Büros, Praxen und Treppenhäuser in Tuttlingen, Möhringen, Nendingen und Eßlingen nach festem Plan. Dazu kommen Fenster, Raffstores, Hausmeisterservice und Grünpflege.",
  bild: { karte: "tuttlingen" },
  bewertung: true,
  facts: [
    { term: "Wo", text: "Kernstadt, Möhringen, Nendingen, Eßlingen" },
    { term: "Regelmäßig", text: "Büro, Praxis, Treppenhaus und Hausmeister" },
    { term: "Einzeln", text: "Glas, Raffstore, Fassade und Grundreinigung" },
    { term: "Betrieb", text: "Aus der Region, Sitz in Meßstetten" },
  ],
  sections: [
    {
      id: "betriebe",
      title: "Büros und Empfang in Betrieben der Medizintechnik",
      blocks: [
        {
          kind: "text",
          text: [
            "Im Gewerbegebiet Gänsäcker in Möhringen sitzen viele Handels- und Produktionsbetriebe der Medizintechnik. Es ist laut Stadt 36 Hektar groß.",
            "Wer dort Kunden empfängt, möchte einen guten ersten Eindruck. Wir reinigen Eingang, Büros, Besprechungsräume, Teeküchen und Sanitärräume. Was in der Produktion gilt, klären wir vorher mit Ihnen.",
          ],
        },
        {
          kind: "links",
          items: [
            { href: "/zielgruppen/buero-gewerbe", title: "Büro und Gewerbe", line: "Regelmäßige Reinigung in Randzeiten." },
            { href: "/zielgruppen/praxen-gesundheitswesen", title: "Praxen", line: "Reinigung nach Ihrem Hygieneplan." },
            { href: "/leistungen/fenster-glasreinigung", title: "Fenster und Glas", line: "Vom Schaufenster bis zur hohen Glasfront." },
          ],
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [
            {
              href: "https://www.tuttlingen.de/de/Wirtschaft-Bauen/Wirtschaftsstandort/Gewerbegebiete/Gaensaecker-(Flaechen-verfuegbar)",
              title: "Stadt Tuttlingen: Gewerbegebiet Gänsäcker",
            },
          ],
        },
      ],
    },
    leistungenIn("Tuttlingen"),
    {
      id: "wohnanlagen",
      title: "Treppenhaus für Vermieter und Verwaltungen",
      blocks: [
        {
          kind: "text",
          text: "In Tuttlinger Wohnhäusern reinigen wir Treppen, Podeste und Eingänge jede Woche oder alle zwei Wochen. Der Gehweg vor dem Haus gehört auch dazu, wenn Sie das möchten. Anlieger müssen ihn in Tuttlingen das ganze Jahr sauber halten.",
        },
        { kind: "quellen", stand: REGELN_STAND, items: [RAEUMREGELN.tuttlingen.quelle], zusatz: REGEL_ZUSATZ },
      ],
    },
    {
      id: "hoehe",
      title: "Vom Donautal bis auf fast 930 Meter",
      blocks: [
        {
          kind: "text",
          text: "Der Marktplatz liegt auf 645 Metern. Bei Eßlingen geht es bis auf rund 927 Meter hinauf. Rasen und Hecken wachsen dort anders als im Tal. Im Jahresplan für die [Grünpflege](/leistungen/gruenanlagenpflege) bekommt deshalb jede Adresse eigene Termine.",
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [{ href: "https://www.tuttlingen.de/de/Die-Stadt/Stadtportrait/Zahlen-und-Fakten", title: "Stadt Tuttlingen: Zahlen und Fakten" }],
        },
      ],
    },
    {
      id: "tonnen",
      title: "Mülltonnen in Wohnanlagen",
      blocks: [
        {
          kind: "text",
          text: "Private Mülltonnen dürfen in Tuttlingen nicht dauerhaft auf dem Gehweg stehen. Sie gehören auf das eigene Grundstück. Nur an den Abfuhrtagen dürfen sie an den Straßenrand. In einem großen Haus muss sich also jemand darum kümmern:",
        },
        {
          kind: "liste",
          items: [
            "Am Abfuhrtag früh hinausstellen, mit geschlossenem Deckel. Die Uhrzeit steht im Abfallkalender des Landkreises.",
            "Nach der Leerung zurück auf das Grundstück bringen.",
            "Im Müllraum nach dem Rechten sehen.",
          ],
        },
        { kind: "text", text: "Diese Arbeit übernehmen wir im [Hausmeisterservice](/leistungen/hausmeisterservice)." },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [
            {
              href: "https://www.tuttlingen.de/de/Die-Stadt/Tuttlingen-aktuell/Pressemitteilungen/Pressemitteilung?view=publish&item=article&id=6862",
              title: "Stadt Tuttlingen: Mülltonnen auf Gehwegen",
            },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Wann reinigen Sie Büros und Praxen in Tuttlingen?",
      answer: "In der Regel vor oder nach der Arbeitszeit, in Praxen außerhalb der Sprechzeiten. Die Zeiten halten wir im Plan fest.",
    },
    {
      question: "Arbeiten Sie in Tuttlingen auch für Privatleute?",
      answer: "Ja, zum Beispiel an Fenstern und Raffstores oder im Garten. Am besten legen Sie mehrere Arbeiten auf einen Termin. Mehr steht auf der Seite [Privathaushalte](/zielgruppen/privathaushalte).",
    },
    {
      question: "Bis wann muss der Gehweg am Sonntag geräumt sein?",
      answer: "In Tuttlingen bis 8.30 Uhr. Werktags ist es 7 Uhr. Schneit es weiter, müssen Sie bis 21 Uhr nachräumen.",
    },
    {
      question: "Muss ich den Gehweg auch im Sommer sauber halten?",
      answer: "Ja. Die Satzung gilt in Tuttlingen nicht nur für Schnee und Eis. Anlieger müssen den Gehweg vor ihrem Haus allgemein sauber halten.",
    },
  ],
  related: {
    items: [
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Treppenhaus, Hausmeisterservice und Grünpflege von einem Betrieb." },
      { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Plan, Ablauf und Kosten der regelmäßigen Reinigung." },
      { href: "/standorte/spaichingen", title: "Gebäudereinigung in Spaichingen", line: "Die Nachbarstadt Richtung Rottweil." },
    ],
  },
  cta: { title: "Was sollen wir in Tuttlingen sauber machen?", text: "Büro, Praxis oder Wohnhaus: Schreiben Sie uns kurz, worum es geht. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2027-01-01",
};
