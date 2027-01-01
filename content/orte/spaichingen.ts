import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";
import { RAEUMREGELN, REGEL_ZUSATZ } from "./raeumregeln";

export const spaichingen: CityContent = {
  slug: "spaichingen",
  path: "/standorte/spaichingen",
  line: "Zwischen Rottweil und Tuttlingen.",
  meta: {
    title: "Gebäudereinigung Spaichingen: Büro, Praxis, Treppenhaus",
    absoluteTitle: true,
    description:
      "Gebäudereinigung in Spaichingen: Büro, Praxis, Treppenhaus, Fenster, Hausmeisterservice und Gartenpflege. Betrieb aus der Region, Angebot kostenlos.",
  },
  crumb: "Spaichingen",
  h1: "Gebäudereinigung in Spaichingen",
  lead:
    "Saubermatik Reinigungsservice reinigt in Spaichingen Büros, Praxen und Treppenhäuser regelmäßig. Auch Fenster, Grundreinigung, Hausmeisterservice und Gartenpflege übernehmen wir. Wir kommen aus Meßstetten.",
  bild: { karte: "spaichingen" },
  bewertung: true,
  facts: [
    { term: "Lage", text: "Zwischen Rottweil und Tuttlingen" },
    { term: "Regelmäßig", text: "Büro, Praxis, Treppenhaus und Hausmeister" },
    { term: "Einzeln", text: "Fenster, Raffstore, Fassade und Grundreinigung" },
    { term: "Betrieb", text: "Aus der Region, Sitz in Meßstetten" },
  ],
  sections: [
    {
      id: "raeume",
      title: "Welche Räume wir in Spaichingen reinigen",
      blocks: [
        {
          kind: "text",
          text: "Wir reinigen in Spaichingen Büros, Kanzleien, Praxen, Ausstellungsräume und Treppenhäuser. In Betrieben mit Produktion übernehmen wir Büro, Empfang, Pausenraum und Sanitärräume. Was in der Halle gilt, klären wir bei der Besichtigung.",
        },
        {
          kind: "links",
          items: [
            { href: "/zielgruppen/buero-gewerbe", title: "Büroreinigung", line: "Mit festem Plan, vor oder nach der Arbeitszeit." },
            { href: "/zielgruppen/praxen-gesundheitswesen", title: "Praxisreinigung", line: "Ihr Hygieneplan bestimmt, was desinfiziert wird." },
            { href: "/leistungen/fenster-glasreinigung", title: "Fenster und Glas", line: "Vom Ladenfenster bis zum Wohnhaus." },
          ],
        },
      ],
    },
    {
      id: "gehweg",
      title: "Gehweg reinigen: Was die Stadt verlangt",
      blocks: [
        {
          kind: "text",
          text: "Anlieger müssen in Spaichingen den Gehweg vor ihrem Grundstück reinigen, nicht nur im Winter. Die Satzung von 1990 nennt Schmutz, Unrat, Unkraut und Laub. Der Kehricht darf nicht zum Nachbarn und nicht in die Straßenrinne.",
        },
        {
          kind: "text",
          text: "In einem Mietshaus bleibt das oft liegen. Wir reinigen den Gehweg zusammen mit dem [Treppenhaus](/leistungen/treppenhausreinigung) oder im [Hausmeisterservice](/leistungen/hausmeisterservice).",
        },
        { kind: "quellen", stand: "Januar 2027", items: [RAEUMREGELN.spaichingen.quelle], zusatz: REGEL_ZUSATZ },
      ],
    },
    {
      id: "kein-salz",
      title: "Streusalz ist verboten, Splitt kommt ins Haus",
      blocks: [
        {
          kind: "text",
          text: "Auf den Gehwegen in Spaichingen sind auftauende Mittel wie Salz ganz verboten. Erlaubt sind Sand, Splitt oder Asche. An den Schuhen kommt das Streugut ins Gebäude. Diese drei Dinge schonen den Boden:",
        },
        {
          kind: "angaben",
          items: [
            { term: "Matte", text: "Eine lange Matte im Eingang fängt das meiste ab. Sie muss oft gesaugt werden." },
            { term: "Reihenfolge", text: "Erst saugen oder kehren, dann wischen. Sonst reibt der Splitt auf dem Boden." },
            { term: "Turnus", text: "Von November bis März öfter reinigen, danach wieder seltener." },
          ],
        },
      ],
    },
    {
      id: "nachbarn",
      title: "Rund um Spaichingen",
      blocks: [
        {
          kind: "text",
          text: "Spaichingen liegt zwischen [Rottweil](/standorte/rottweil) und [Tuttlingen](/standorte/tuttlingen). Dort arbeiten wir auch. Haben Sie Häuser in mehreren Orten, bekommen Sie für jedes Haus einen eigenen Plan.",
        },
      ],
    },
    leistungenIn("Spaichingen"),
  ],
  faq: [
    {
      question: "Wer ist für den Gehweg zuständig, wenn es nur auf einer Seite einen gibt?",
      answer: "In Spaichingen nur die Anlieger auf der Seite mit dem Gehweg. So steht es in der Satzung der Stadt.",
    },
    {
      question: "Übernehmen Sie in Spaichingen auch kleine Aufträge?",
      answer: "Ja, zum Beispiel Fenster oder Garten an einem Wohnhaus oder ein kleines Büro. Beschreiben Sie uns kurz, worum es geht.",
    },
    {
      question: "Bis wann muss man räumen und streuen?",
      answer: "Werktags bis 7 Uhr, an Sonn- und Feiertagen bis 8 Uhr. Die Pflicht endet in Spaichingen erst um 22 Uhr. Mehr dazu steht im [Ratgeber](/wissen/raeum-und-streupflicht).",
    },
  ],
  related: {
    items: [
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Treppenhaus, Hausmeisterservice und Grünpflege von einem Betrieb." },
      { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Plan, Ablauf und Kosten der regelmäßigen Reinigung." },
      { href: "/wissen/kehrwoche", title: "Ratgeber: Kehrwoche", line: "Wer putzen muss und wann eine Firma übernehmen darf." },
    ],
  },
  cta: { title: "Was sollen wir in Spaichingen übernehmen?", text: "Schreiben Sie uns, um welches Gebäude es geht. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2027-01-01",
};
