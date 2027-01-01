import type { ServiceContent } from "@/content/types";

export const entruempelung: ServiceContent = {
  slug: "entruempelung",
  path: "/leistungen/entruempelung",
  serviceType: "Entrümpelung und Haushaltsauflösung",
  wo: "Wo räumen wir Wohnungen und Häuser?",
  meta: {
    title: "Entrümpelung und Haushaltsauflösung im Zollernalbkreis",
    absoluteTitle: true,
    description:
      "Entrümpelung von Wohnung, Haus, Keller und Gewerbe: vorher ansehen, sortieren, räumen und besenrein übergeben. Zollernalbkreis und Umgebung. Angebot kostenlos.",
  },
  crumb: "Entrümpelung",
  h1: "Entrümpelung und Haushaltsauflösung",
  lead:
    "Saubermatik Reinigungsservice räumt Wohnungen, Häuser, Keller und Gewerberäume im Zollernalbkreis, in Rottweil und Umgebung. Vorher klären wir mit Ihnen, was bleibt. Die Räume übergeben wir besenrein, auf Wunsch gründlich gereinigt.",
  bild: { scene: "objekt-raeumen" },
  facts: [
    { term: "Entsorgung", text: "Getrennt nach Wertstoffen, Sperrmüll und Restmüll" },
    { term: "Ergebnis", text: "Besenreine Übergabe" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung, größere Aufträge auch weiter weg" },
    { term: "Angebot", text: "Nach kostenloser Besichtigung" },
  ],
  sections: [
    {
      id: "wann",
      title: "Wann hilft eine Entrümpelung?",
      blocks: [
        {
          kind: "liste",
          items: [
            "Ein Haushalt wird aufgelöst, zum Beispiel nach einem Todesfall oder beim Umzug ins Pflegeheim.",
            "Eine Wohnung muss vor der Übergabe leer sein.",
            "Mieter sind ausgezogen und haben Dinge zurückgelassen.",
            "Keller, Dachboden oder Garage sind über die Jahre immer voller geworden.",
            "Ein Laden, ein Büro oder ein Lager wird geschlossen.",
          ],
        },
      ],
    },
    {
      id: "ablauf",
      title: "So läuft es ab",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Durchgehen", text: "Wir sehen uns die Räume mit Ihnen an. Sie sagen, was bleibt." },
            { title: "Angebot", text: "Sie bekommen ein schriftliches Angebot mit Termin und Umfang." },
            { title: "Sortieren", text: "Wir trennen, was Sie behalten, was andere noch brauchen können und was entsorgt wird." },
            { title: "Räumen", text: "Wir tragen alles heraus und stimmen Container und Entsorger ab." },
            { title: "Übergeben", text: "Die Räume sind leer und besenrein. Auf Wunsch reinigen wir gründlich nach." },
          ],
        },
      ],
    },
    {
      id: "vorbereiten",
      title: "Was sollten Sie vorher tun?",
      blocks: [
        {
          kind: "liste",
          items: [
            "Papiere, Schmuck, Fotos und Schlüssel heraussuchen. Nehmen Sie sich dafür Zeit.",
            "Markieren, was bleiben soll. Ein Klebepunkt reicht.",
            "Klären, wer entscheiden darf. Bei einem Erbe sind das oft mehrere Personen.",
            "Zufahrt und Aufzug prüfen. Vielleicht braucht der Container einen Stellplatz.",
          ],
        },
        {
          kind: "text",
          text: "Finden wir beim Räumen noch Papiere oder Wertsachen, legen wir sie für Sie zur Seite.",
        },
      ],
    },
    {
      id: "grenzen",
      title: "Was gehört nicht in den Container?",
      blocks: [
        {
          kind: "text",
          text: "Farben, Öle, Batterien und Chemikalien müssen getrennt entsorgt werden. Asbest darf nur ein Betrieb mit der nötigen Sachkunde ausbauen. Sagen Sie uns vorher, wenn es so etwas im Haus geben könnte. Dann klären wir, wer es übernimmt.",
        },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet eine Entrümpelung?",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Der Preis einer Entrümpelung hängt von der Menge, den Stoffen und dem Weg nach draußen ab. Das sehen wir erst vor Ort. Ein Foto reicht selten, weil viel in Schränken steckt.",
        },
        {
          kind: "tabelle",
          caption: "Was den Preis der Entrümpelung bestimmt",
          head: ["Punkt", "Warum er zählt"],
          rows: [
            ["Menge", "Sie bestimmt, wie lange es dauert und wie groß der Container sein muss."],
            ["Art der Sachen", "Die Entsorgung von Holz, Metall und Restmüll kostet unterschiedlich viel."],
            ["Stockwerk", "Ohne Aufzug wird jedes Stück getragen."],
            ["Ausbau", "Einbauschränke, Teppichböden und Küchen brauchen extra Zeit."],
            ["Reinigung danach", "Eine [Grundreinigung](/leistungen/grundreinigung) kommt auf Wunsch dazu."],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Was heißt besenrein?",
      answer:
        "Die Räume sind leer und grob gereinigt: Der Boden ist gefegt, Spinnweben und grober Schmutz sind weg. Fenster putzen oder Flecken entfernen gehört nicht dazu. Das übernehmen wir auf Wunsch mit einer [Grundreinigung](/leistungen/grundreinigung).",
    },
    {
      question: "Muss ich dabei sein?",
      answer: "Bei der Besichtigung und bei der Übergabe ist es gut. Dazwischen reicht ein Schlüssel.",
    },
    {
      question: "Was passiert mit Dingen, die noch gut sind?",
      answer: "Das entscheiden Sie. Wir sortieren nach Ihrer Vorgabe: behalten, weitergeben oder entsorgen.",
    },
    {
      question: "Machen Sie das auch für Hausverwaltungen?",
      answer:
        "Ja, zum Beispiel nach einem Auszug. Danach können wir die Wohnung auch reinigen. Mehr dazu steht auf der Seite [für Hausverwaltungen](/zielgruppen/hausverwaltungen).",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/grundreinigung", title: "Grundreinigung", line: "Damit die Räume danach bezugsfertig sind." },
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Vom Auszug bis zur nächsten Vermietung." },
      { href: "/leistungen/hausmeisterservice", title: "Hausmeisterservice", line: "Kleine Arbeiten und Kontrollgänge am Objekt." },
    ],
  },
  cta: { title: "Was soll weg?", text: "Beschreiben Sie kurz Räume und Termin. Besichtigung und Angebot sind kostenlos und unverbindlich.", photo: false },
  updatedAt: "2027-01-01",
};
