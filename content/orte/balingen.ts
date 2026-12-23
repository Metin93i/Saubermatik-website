import type { CityContent } from "@/content/types";
import { RAEUMREGELN, REGELN_STAND, REGEL_ZUSATZ, regelAngaben } from "./raeumregeln";

export const balingen: CityContent = {
  slug: "balingen",
  path: "/standorte/balingen",
  line: "Kernstadt und zwölf Stadtteile.",
  meta: {
    title: "Gebäudereinigung Balingen: Büro, Praxis, Glas",
    description:
      "Gebäudereinigung in Balingen und zwölf Stadtteilen: Büro, Praxis, Laden, Treppenhaus, Fenster und Winterdienst. Inhabergeführt, Angebot kostenlos.",
  },
  crumb: "Balingen",
  h1: "Gebäudereinigung in Balingen",
  lead:
    "In Balingen reinigen wir Büros, Praxen, Läden und Treppenhäuser nach festem Plan. Dazu kommen Fenster, Raffstores, Grundreinigung und Winterdienst. Wir arbeiten in der Kernstadt und in allen zwölf Stadtteilen. Unser Betrieb sitzt in Meßstetten. Ihr Ansprechpartner ist der Inhaber persönlich.",
  bild: { karte: "balingen" },
  facts: [
    { term: "Wo", text: "Kernstadt und zwölf Stadtteile" },
    { term: "Regelmäßig", text: "Büro, Praxis, Laden und Treppenhaus" },
    { term: "Einzeln", text: "Glas, Raffstore, Fassade und Grundreinigung" },
    { term: "Angebot", text: "Kostenlos und unverbindlich" },
  ],
  sections: [
    {
      id: "gewerbe",
      title: "Vom Laden in der Innenstadt bis zur Halle im Gewerbegebiet",
      blocks: [
        {
          kind: "text",
          text: "Ihr Betrieb liegt in den Gebieten Rote Länder, Bangraben, Steinenbühl oder Gehrn? Oder mitten in der Stadt? Wir kommen zu Ihnen und sehen uns an, was gebraucht wird. Oft ist es eine Mischung:",
        },
        {
          kind: "links",
          items: [
            { href: "/zielgruppen/buero-gewerbe", title: "Büros und Verkaufsräume", line: "Regelmäßig, in der Regel vor oder nach der Arbeitszeit." },
            { href: "/leistungen/fenster-glasreinigung", title: "Schaufenster und Glasfronten", line: "Innen und außen, mit festen Terminen über das Jahr." },
            { href: "/zielgruppen/praxen-gesundheitswesen", title: "Praxen", line: "Reinigung nach Ihrem Hygieneplan." },
            { href: "/leistungen/grundreinigung", title: "Grundreinigung", line: "Nach Umbau, Umzug oder bei alten Böden." },
          ],
        },
      ],
    },
    {
      id: "winter",
      title: "Räumen und Streuen in Balingen: Was gilt?",
      blocks: [
        {
          kind: "angaben",
          items: regelAngaben("balingen", [
            { term: "Die Stadt", text: "Der Bauhof räumt die Straßen und die wichtigen Gehwege, an denen es keine Anlieger gibt." },
          ]),
        },
        { kind: "quellen", stand: REGELN_STAND, items: [RAEUMREGELN.balingen.quelle], zusatz: REGEL_ZUSATZ },
        {
          kind: "hinweis",
          text: "Die Verkehrssicherungspflicht übernehmen wir nur auf Grundlage einer klaren schriftlichen Vereinbarung. Ihre Kontroll- und Überwachungspflicht als Auftraggeber bleibt bestehen.",
        },
      ],
    },
    {
      id: "wetter",
      title: "Frost gibt es hier viel öfter als Schnee",
      blocks: [
        {
          kind: "text",
          text: [
            "An der Wetterstation in Heselwangen gab es im Mittel der Jahre 1991 bis 2020 rund 91 Frosttage im Jahr. Eine geschlossene Schneedecke lag an etwa 30 Tagen. In den Wintern 2023/24 und 2024/25 war es deutlich weniger Schnee.",
            "Glatt werden kann es also auch in Wochen ohne Schnee. Deshalb legen wir im [Winterdienstplan](/leistungen/winterdienst) fest, bei welchen Kriterien wir ausrücken.",
          ],
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [
            { href: "https://wetterstation.balingen.de/wetter/wi_25_02.htm", title: "Wetterstation Balingen-Heselwangen: Bericht zum Winter" },
            { href: "https://wetterstation.balingen.de/wetter/wi_v_25.htm", title: "Wetterstation Balingen-Heselwangen: Jahr 2025" },
          ],
        },
      ],
    },
    {
      id: "hecken",
      title: "Hecken an Gehweg und Straße",
      blocks: [
        {
          kind: "text",
          text: [
            "Wer in Balingen Hecken, Sträucher oder Bäume an der Straße hat, muss sie regelmäßig zurückschneiden. Über dem Gehweg müssen 2,50 Meter frei bleiben, über der Fahrbahn 4,50 Meter.",
            "Starker Rückschnitt ist nur von Oktober bis Februar erlaubt. Im Sommer sind schonende Formschnitte möglich. Beides gehört zu unserer [Grünanlagenpflege](/leistungen/gruenanlagenpflege).",
          ],
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [{ href: "https://www.balingen.de/leben-in-balingen/Buergerservice/heckenschnitt", title: "Stadt Balingen: Heckenschnitt" }],
        },
      ],
    },
  ],
  faq: [
    {
      question: "In welchen Stadtteilen von Balingen arbeiten Sie?",
      answer:
        "In allen: Dürrwangen, Endingen, Engstlatt, Erzingen, Frommern, Heselwangen, Ostdorf, Roßwangen, Stockenhausen, Streichen, Weilstetten und Zillhausen. Und natürlich in der Kernstadt.",
    },
    {
      question: "Darf ich in Balingen Salz auf den Gehweg streuen?",
      answer: "In der Regel nicht. Erlaubt ist es laut Stadt nur an besonders gefährlichen Stellen oder bei Blitzeis. Die Stadt empfiehlt Splitt, Sand oder Asche.",
    },
    {
      question: "Wo gibt es in Balingen Streusplitt?",
      answer: "Die Stadt stellt auch im Winter 2026/2027 kostenlos Splitt bereit. Er kann auf dem Festplatz an der Uhlandstraße abgeholt werden.",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/winterdienst", title: "Winterdienst", line: "Plan, Kriterien und Einsatzfenster." },
      { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstores und Lamellen", line: "Am besten am selben Termin wie die Fenster." },
      { href: "/wissen/raeum-und-streupflicht", title: "Ratgeber: Räum- und Streupflicht", line: "Zeiten und Regeln in den Städten der Region." },
    ],
  },
  cta: { title: "Was sollen wir uns in Balingen ansehen?", text: "Büro, Praxis, Laden oder Wohnhaus: Beschreiben Sie es kurz. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
