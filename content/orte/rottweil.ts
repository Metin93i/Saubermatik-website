import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";
import { RAEUMREGELN, REGELN_STAND, REGEL_ZUSATZ, regelAngaben } from "./raeumregeln";

export const rottweil: CityContent = {
  slug: "rottweil",
  path: "/standorte/rottweil",
  line: "Innenstadt, sechs Stadtteile und Gewerbegebiet bei Zimmern ob Rottweil.",
  meta: {
    title: "Gebäudereinigung Rottweil: Büro, WEG und Glas",
    description:
      "Gebäudereinigung in Rottweil und sechs Stadtteilen: Büro, Praxis, Treppenhaus, Glas, Raffstore und Winterdienst. Betrieb aus Meßstetten, Angebot kostenlos.",
  },
  crumb: "Rottweil",
  h1: "Gebäudereinigung in Rottweil",
  lead:
    "Ob Büro in der Innenstadt oder Firmengebäude im Gewerbegebiet: Saubermatik reinigt in Rottweil nach einem Plan, den wir mit Ihnen abstimmen. Auch Glasfronten, Raffstores und Winterdienst übernehmen wir.",
  bild: { karte: "rottweil" },
  facts: [
    { term: "Wo", text: "Kernstadt und sechs Stadtteile" },
    { term: "Regelmäßig", text: "Büro, Praxis, Laden und Treppenhaus" },
    { term: "Einzeln", text: "Glas, Raffstore, Fassade und Grundreinigung" },
    { term: "Betrieb", text: "Inhabergeführt, Sitz in Meßstetten" },
  ],
  sections: [
    {
      id: "gewerbe",
      title: "Für Betriebe in Rottweil und Zimmern ob Rottweil",
      blocks: [
        {
          kind: "text",
          text: [
            "Rottweil hat mit Zimmern ob Rottweil das Industrie- und Gewerbegebiet INKOM Südwest entwickelt. Mit über 60 Hektar ist es laut Stadt das größte in der Region Schwarzwald-Baar-Heuberg.",
            "Ob dort, in der Innenstadt oder in einem Stadtteil: Wir sehen uns Ihr Gebäude an und machen dann einen Plan.",
          ],
        },
        {
          kind: "links",
          items: [
            { href: "/zielgruppen/buero-gewerbe", title: "Büro und Ausstellung", line: "Regelmäßige Reinigung vor oder nach der Arbeitszeit." },
            { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstores am Firmengebäude", line: "Seite für Seite, Ihr Betrieb kann weiterlaufen." },
            { href: "/leistungen/fassadenreinigung", title: "Fassade", line: "Schonend und passend zum Material." },
          ],
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [{ href: "https://www.rottweil.de/de/Stadt-Buerger/Unsere-Stadt/Stadtportrait", title: "Stadt Rottweil: Stadtportrait" }],
        },
      ],
    },
    leistungenIn("Rottweil"),
    {
      id: "winter",
      title: "Räumen und Streuen in Rottweil: Was gilt?",
      blocks: [
        {
          kind: "angaben",
          items: regelAngaben("rottweil", [
            { term: "Innenstadt", text: "In der Waldtorstraße ist zum Beispiel die ganze Breite des Gehwegs zu räumen." },
          ]),
        },
        { kind: "quellen", stand: REGELN_STAND, items: [RAEUMREGELN.rottweil.quelle], zusatz: REGEL_ZUSATZ },
        {
          kind: "hinweis",
          text: "Die Verkehrssicherungspflicht übernehmen wir nur auf Grundlage einer klaren schriftlichen Vereinbarung. Ihre Kontroll- und Überwachungspflicht als Auftraggeber bleibt bestehen.",
        },
      ],
    },
    {
      id: "wohnhaeuser",
      title: "Für Wohnhäuser: Gehweg, Laub und Tonnen",
      blocks: [
        {
          kind: "angaben",
          items: [
            { term: "Gehweg", text: "Anlieger müssen ihn das ganze Jahr sauber halten. Schmutz, Unrat, Unkraut und Laub gehören weg." },
            { term: "Kehricht", text: "Er darf nicht in die Straßenrinne und nicht zum Nachbarn gekehrt werden." },
            { term: "Mülltonnen", text: "Sie müssen am Abfuhrtag spätestens um 6.30 Uhr bereitstehen. Ist das Müllfahrzeug schon durch die Straße gefahren, wird die Tonne nicht mehr geleert." },
          ],
        },
        {
          kind: "text",
          text: "An Wohnanlagen, Mehrfamilienhäusern und Firmengebäuden übernehmen wir das alles. Der [Hausmeisterservice](/leistungen/hausmeisterservice) kümmert sich um Gehweg, Tonnen und Kontrollgänge, die [Grünanlagenpflege](/leistungen/gruenanlagenpflege) um Laub und Hecken.",
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [
            RAEUMREGELN.rottweil.quelle,
            {
              href: "https://www.landkreis-rottweil.de/de/aktuelles/aktuelle-nachrichten/nachricht?view=publish&item=article&id=5285",
              title: "Landkreis Rottweil: Hinweise zur Müllabfuhr",
            },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Wann darf ich in Rottweil Salz streuen?",
      answer:
        "Nur bei Eisglätte. Und nur dann, wenn auf oder am Gehweg keine Bäume oder Sträucher stehen, denen salziges Schmelzwasser schaden kann. Sonst nimmt man Sand, Splitt, Asche oder Granulat.",
    },
    {
      question: "In welchen Stadtteilen von Rottweil arbeiten Sie?",
      answer: "In der Kernstadt und in Feckenhausen, Göllsdorf, Hausen, Neufra, Neukirch und Zepfenhan.",
    },
    {
      question: "Kann ich Büro und Winterdienst zusammen vergeben?",
      answer: "Ja. Sie haben dann einen Ansprechpartner für innen und außen. Den Winterdienst übernehmen wir nach schriftlicher Vereinbarung.",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/winterdienst", title: "Winterdienst", line: "Plan, Kriterien und Einsatzfenster." },
      { href: "/leistungen/treppenhausreinigung", title: "Treppenhausreinigung", line: "Auch als Ersatz für die Kehrwoche." },
      { href: "/wissen/raeum-und-streupflicht", title: "Ratgeber: Räum- und Streupflicht", line: "Zeiten und Regeln in den Städten der Region." },
    ],
  },
  cta: { title: "Was steht in Rottweil an?", text: "Beschreiben Sie uns kurz Gebäude und Aufgabe. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
