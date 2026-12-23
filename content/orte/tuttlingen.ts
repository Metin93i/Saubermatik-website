import type { CityContent } from "@/content/types";
import { RAEUMREGELN, REGELN_STAND, REGEL_ZUSATZ, regelAngaben } from "./raeumregeln";

export const tuttlingen: CityContent = {
  slug: "tuttlingen",
  path: "/standorte/tuttlingen",
  line: "Mit Möhringen, Nendingen und Eßlingen.",
  meta: {
    title: "Gebäudereinigung Tuttlingen: Büro und Praxis",
    description:
      "Gebäudereinigung in Tuttlingen, Möhringen, Nendingen und Eßlingen: Büro, Praxis, Treppenhaus, Glas und Winterdienst. Inhabergeführt, Angebot kostenlos.",
  },
  crumb: "Tuttlingen",
  h1: "Gebäudereinigung in Tuttlingen",
  lead:
    "In Tuttlingen reinigen wir Büros, Praxen und Treppenhäuser regelmäßig. Dazu kommen Fenster, Raffstores, Grundreinigung, Hausmeisterservice und Winterdienst. Wir arbeiten auch in Möhringen, Nendingen und Eßlingen. Unser Betrieb sitzt in Meßstetten. Ihr Ansprechpartner ist der Inhaber persönlich.",
  bild: { karte: "tuttlingen" },
  facts: [
    { term: "Wo", text: "Kernstadt, Möhringen, Nendingen, Eßlingen" },
    { term: "Regelmäßig", text: "Büro, Praxis, Treppenhaus und Hausmeister" },
    { term: "Einzeln", text: "Glas, Raffstore, Fassade und Grundreinigung" },
    { term: "Angebot", text: "Kostenlos und unverbindlich" },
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
    {
      id: "winter",
      title: "Räumen und Streuen in Tuttlingen: Was gilt?",
      blocks: [
        {
          kind: "angaben",
          items: regelAngaben("tuttlingen", [
            { term: "Nur ein Gehweg", text: "Gibt es nur auf einer Straßenseite einen Gehweg, sind die Anlieger auf dieser Seite zuständig." },
          ]),
        },
        { kind: "quellen", stand: REGELN_STAND, items: [RAEUMREGELN.tuttlingen.quelle], zusatz: REGEL_ZUSATZ },
        {
          kind: "hinweis",
          text: "Die Verkehrssicherungspflicht übernehmen wir nur auf Grundlage einer klaren schriftlichen Vereinbarung. Ihre Kontroll- und Überwachungspflicht als Auftraggeber bleibt bestehen.",
        },
      ],
    },
    {
      id: "hoehe",
      title: "Vom Donautal bis fast auf 930 Meter",
      blocks: [
        {
          kind: "text",
          text: "Der Marktplatz liegt auf 645 Metern. Bei Eßlingen geht es bis auf rund 927 Meter hinauf. Das Wetter kann am selben Morgen also ganz verschieden sein. Im [Winterdienstplan](/leistungen/winterdienst) halten wir deshalb für jede Adresse eigene Kriterien fest.",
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
            "Am Abfuhrtag spätestens um 6 Uhr hinausstellen, mit geschlossenem Deckel.",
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
            { href: "https://www.rietheim-weilheim.de/leben-wohnen/bauen-info/abfall", title: "Gemeinde Rietheim-Weilheim: Abfuhr im Landkreis Tuttlingen" },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Was passiert, wenn der Abfall im Winter in der Tonne festfriert?",
      answer:
        "Dann wird die Tonne vielleicht nicht ganz leer. Eine zusätzliche Abholung ist laut Landkreis nicht vorgesehen. Er rät, Abfälle trocken einzuwerfen und die Tonne geschützt aufzustellen.",
    },
    {
      question: "Bis wann muss der Gehweg am Sonntag geräumt sein?",
      answer: "In Tuttlingen bis 8.30 Uhr. Werktags ist es 7 Uhr. Je nach Bedarf gilt die Pflicht bis 21 Uhr.",
    },
    {
      question: "Muss ich den Gehweg auch im Sommer sauber halten?",
      answer: "Ja. Die Satzung gilt in Tuttlingen nicht nur für Schnee und Eis. Anlieger müssen den Gehweg vor ihrem Haus allgemein sauber halten.",
    },
  ],
  related: {
    items: [
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Treppenhaus, Außenanlagen und Winterdienst von einem Betrieb." },
      { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Plan, Ablauf und Kosten der regelmäßigen Reinigung." },
      { href: "/wissen/raeum-und-streupflicht", title: "Ratgeber: Räum- und Streupflicht", line: "Zeiten und Regeln in den Städten der Region." },
    ],
  },
  cta: { title: "Welche Räume in Tuttlingen sind es?", text: "Büro, Praxis oder Wohnhaus: Schreiben Sie uns kurz, worum es geht. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
