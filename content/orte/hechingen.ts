import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";
import { RAEUMREGELN, REGELN_STAND, REGEL_ZUSATZ, regelAngaben } from "./raeumregeln";

export const hechingen: CityContent = {
  slug: "hechingen",
  path: "/standorte/hechingen",
  line: "Kernstadt und acht Stadtteile.",
  meta: {
    title: "Gebäudereinigung Hechingen: Büro, Praxis, WEG",
    description:
      "Gebäudereinigung in Hechingen und acht Stadtteilen: Büro, Praxis, Treppenhaus, Glas und Winterdienst. Betrieb aus Meßstetten, Angebot kostenlos.",
  },
  crumb: "Hechingen",
  h1: "Gebäudereinigung in Hechingen",
  lead:
    "Saubermatik reinigt in Hechingen Büros, Praxen und Treppenhäuser nach einem festen Plan. Auf Wunsch übernehmen wir auch Fenster, Raffstores, Gartenpflege und Winterdienst.",
  bild: { karte: "hechingen" },
  facts: [
    { term: "Wo", text: "Kernstadt und acht Stadtteile" },
    { term: "Regelmäßig", text: "Büro, Praxis, Treppenhaus und Außenanlage" },
    { term: "Einzeln", text: "Glas, Raffstore, Fassade und Grundreinigung" },
    { term: "Betrieb", text: "Inhabergeführt, Sitz in Meßstetten" },
  ],
  sections: [
    {
      id: "medizintechnik",
      title: "Für Praxen und Betriebe der Medizintechnik",
      blocks: [
        {
          kind: "text",
          text: [
            "Hechingen ist ein Standort der Medizintechnik. Das Netzwerk Medical Valley Hechingen zählt laut Stadt mehr als 70 Unternehmen.",
            "Auch dort gibt es ganz normale Räume: Büros, Flure, Besprechungsräume, Küchen und Sanitärräume. Um die kümmern wir uns. In Praxen ist Ihr Hygieneplan die Grundlage für unsere Arbeit.",
          ],
        },
        {
          kind: "links",
          items: [
            { href: "/zielgruppen/praxen-gesundheitswesen", title: "Praxisreinigung", line: "Nach Hygieneplan, in der Regel außerhalb der Sprechzeiten." },
            { href: "/zielgruppen/buero-gewerbe", title: "Büroreinigung", line: "Vor oder nach der Arbeitszeit, mit festem Plan." },
            { href: "/leistungen/fenster-glasreinigung", title: "Fenster und Glas", line: "Auch Glasfronten. Wie wir herankommen, sehen wir bei der Besichtigung." },
          ],
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [{ href: "https://www.hechingen.de/de/Wirtschaft-Bauen/Medical-Valley-Hechingen", title: "Stadt Hechingen: Medical Valley Hechingen" }],
        },
      ],
    },
    leistungenIn("Hechingen"),
    {
      id: "winter",
      title: "Räumen und Streuen in Hechingen: Was gilt?",
      blocks: [
        {
          kind: "angaben",
          items: regelAngaben("hechingen", [
            { term: "Wer räumt", text: "Eigentümer und Besitzer. Das können auch Mieter und Pächter sein." },
          ]),
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [
            RAEUMREGELN.hechingen.quelle,
            {
              href: "https://www.hechingen.de/de/Rathaus/Dienstleistungen-A-Z/Dienstleistung?view=publish&item=service&id=889",
              title: "Stadt Hechingen: Wer räumen und streuen muss",
            },
          ],
          zusatz: REGEL_ZUSATZ,
        },
        {
          kind: "hinweis",
          text: "Die Verkehrssicherungspflicht übernehmen wir nur auf Grundlage einer klaren schriftlichen Vereinbarung. Ihre Kontroll- und Überwachungspflicht als Auftraggeber bleibt bestehen.",
        },
      ],
    },
    {
      id: "hoehe",
      title: "Mehr als 200 Höhenmeter zwischen Stein und Beuren",
      blocks: [
        {
          kind: "text",
          text: "Stein liegt auf 453 Metern im Tal der Starzel, Beuren auf 684 Metern. In Beuren kann Schnee liegen, während es in Stein regnet. Im [Winterdienstplan](/leistungen/winterdienst) legen wir die Kriterien deshalb für jede Adresse einzeln fest.",
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [{ href: "https://www.hechingen.de/de/Unsere-Stadt/Stadtteile", title: "Stadt Hechingen: Stadtteile" }],
        },
      ],
    },
    {
      id: "gehweg",
      title: "Gehweg reinigen: So will es die Stadt",
      blocks: [
        {
          kind: "text",
          text: "Anlieger müssen den Gehweg in Hechingen auch reinigen. Für Hausverwaltungen heißt das: Jemand muss sich im ganzen Jahr darum kümmern.",
        },
        {
          kind: "liste",
          items: [
            "Schmutz, Unrat, Unkraut und Laub gehören weg.",
            "Der Kehricht ist sofort zu beseitigen.",
            "Er darf nicht zum Nachbarn und nicht in die Straßenrinne gekehrt werden.",
          ],
        },
        {
          kind: "text",
          text: "Wir übernehmen das zusammen mit dem [Treppenhaus](/leistungen/treppenhausreinigung) oder im [Hausmeisterservice](/leistungen/hausmeisterservice).",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Reinigen Sie in Hechingen auch kleine Büros?",
      answer: "Ja, vom Einzelbüro bis zur Gewerbefläche. Wir sehen uns die Räume an und machen einen Plan, der zu Größe und Nutzung passt.",
    },
    {
      question: "Bis wann muss der Gehweg am Sonntag frei sein?",
      answer: "In Hechingen bis 8 Uhr. In Albstadt und Balingen haben Anlieger bis 9 Uhr Zeit. Wer Häuser in mehreren Städten verwaltet, sollte das wissen.",
    },
    {
      question: "In welchen Stadtteilen arbeiten Sie?",
      answer: "In der Kernstadt und in Bechtoldsweiler, Beuren, Boll, Schlatt, Sickingen, Stein, Stetten und Weilheim.",
    },
  ],
  related: {
    items: [
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Treppenhaus, Außenanlagen und Winterdienst von einem Betrieb." },
      { href: "/wissen/raeum-und-streupflicht", title: "Ratgeber: Räum- und Streupflicht", line: "Zeiten und Regeln in den Städten der Region." },
      { href: "/standorte/tuebingen", title: "Gebäudereinigung in Tübingen", line: "Weiter im Norden gelten andere Regeln." },
    ],
  },
  cta: { title: "Welche Räume in Hechingen sind es?", text: "Schreiben Sie uns, was gereinigt werden soll. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
