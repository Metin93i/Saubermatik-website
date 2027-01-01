import type { ServiceContent } from "@/content/types";

export const treppenhaus: ServiceContent = {
  slug: "treppenhausreinigung",
  path: "/leistungen/treppenhausreinigung",
  serviceType: "Treppenhausreinigung",
  wo: "Wo reinigen wir Treppenhäuser?",
  meta: {
    title: "Treppenhausreinigung im Zollernalbkreis",
    description:
      "Treppenhausreinigung für Hausverwaltungen, WEG und Vermieter: Stufen, Handläufe, Eingang und Briefkästen nach festem Plan. Angebot kostenlos.",
  },
  crumb: "Treppenhausreinigung",
  h1: "Treppenhausreinigung",
  lead:
    "Saubermatik Reinigungsservice reinigt Treppenhäuser im Zollernalbkreis, in Rottweil und Umgebung nach einem festen Plan. Dazu gehören Stufen, Podeste, Handläufe, Eingang und Briefkästen. Auf Wunsch nehmen wir Fenster und Keller dazu.",
  bild: { scene: "objekt-treppenhaus" },
  facts: [
    { term: "Turnus", text: "Üblich ist jede Woche oder alle zwei Wochen" },
    { term: "Abrechnung", text: "Getrennt nach Objekt" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung" },
    { term: "Angebot", text: "Kostenlos und unverbindlich" },
  ],
  sections: [
    {
      id: "leistungen",
      title: "Was reinigen wir im Treppenhaus?",
      blocks: [
        {
          kind: "tabelle",
          caption: "Beispiel für einen Reinigungsplan im Treppenhaus",
          head: ["Bereich", "Was wir tun", "Wie oft"],
          rows: [
            ["Eingang", "Boden wischen, Schmutzfangmatte saugen, Türgriffe abwischen", "Bei jeder Reinigung"],
            ["Stufen und Podeste", "Kehren oder saugen, danach feucht wischen", "Bei jeder Reinigung"],
            ["Handläufe und Geländer", "Feucht abwischen", "Bei jeder Reinigung"],
            ["Briefkästen, Klingeln, Lichtschalter", "Abwischen", "Etwa einmal im Monat"],
            ["Keller und Nebenräume", "Kehren, Spinnweben entfernen", "Etwa einmal im Monat"],
            ["Fenster im Treppenhaus", "Glas und Rahmen reinigen", "Nach Vereinbarung"],
          ],
        },
        {
          kind: "text",
          text: "Der Plan ist ein Beispiel. Ein Haus mit vielen Kindern und Fahrrädern braucht mehr als ein ruhiges Haus mit vier Wohnungen.",
        },
      ],
    },
    {
      id: "kehrwoche",
      title: "Kehrwoche abgeben: Wie geht das?",
      blocks: [
        {
          kind: "text",
          text: [
            "In vielen Häusern putzen die Bewohner reihum. Bei uns heißt das Kehrwoche. Oft klappt es irgendwann nicht mehr: Einer macht es gründlich, einer gar nicht, einer kann nicht mehr.",
            "Dann übernimmt eine Firma. So gehen Sie vor:",
          ],
        },
        {
          kind: "schritte",
          items: [
            { title: "Regeln prüfen", text: "Sehen Sie nach, was in Hausordnung und Mietverträgen zur Reinigung steht." },
            { title: "Umfang festlegen", text: "Wir sehen uns das Haus an und machen ein Angebot mit Plan und Turnus." },
            { title: "Entscheiden", text: "In einer Eigentümergemeinschaft entscheiden die Eigentümer. Im Mietshaus kommt es auf die Mietverträge an. Steht dort die Kehrwoche, brauchen Vermieter für die Umlage der Kosten in der Regel die Zustimmung der Mieter." },
            { title: "Bewohner informieren", text: "Oft reicht ein Aushang: wer reinigt, an welchem Tag und wohin man sich wendet. Auf Wunsch bringen wir ihn mit." },
          ],
        },
        {
          kind: "text",
          text: "Wer putzen muss und wer die Firma bezahlt, erklärt der [Ratgeber zur Kehrwoche](/wissen/kehrwoche).",
        },
        {
          kind: "hinweis",
          text: "Ob die Kosten umlagefähig sind, richtet sich nach Mietvertrag und § 2 BetrKV.",
        },
      ],
      danach: { scene: "objekt-hausmeister" },
    },
    {
      id: "nachweis",
      title: "Woran sehen Sie, dass gereinigt wurde?",
      blocks: [
        {
          kind: "text",
          text: "Am besten am Treppenhaus selbst. Dazu gibt es drei einfache Wege:",
        },
        {
          kind: "angaben",
          items: [
            { term: "Fester Tag", text: "Alle im Haus wissen, wann gereinigt wird." },
            { term: "Protokoll", text: "Auf Wunsch halten wir fest, was wann erledigt wurde. Sie bekommen das Protokoll als PDF, den Umfang legen wir je Objekt fest." },
            { term: "Melde-QR", text: "Ein Code im Eingang. Wer etwas bemerkt, scannt ihn und schreibt uns direkt. Die Verwaltung muss nichts weiterleiten. So funktioniert [SecureOps](/secureops)." },
          ],
        },
        {
          kind: "text",
          text: "Auffälligkeiten wie eine defekte Lampe oder ein loses Geländer melden wir Ihnen, wenn wir sie bei der Arbeit sehen.",
        },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet die Treppenhausreinigung?",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Der Preis der Treppenhausreinigung hängt vor allem von den Etagen, dem Turnus und dem Boden ab. Für ein Angebot reichen am Anfang die Zahl der Etagen, die Zahl der Wohnungen und der gewünschte Turnus.",
        },
        {
          kind: "tabelle",
          caption: "Was den Preis der Treppenhausreinigung bestimmt",
          head: ["Punkt", "Warum er zählt"],
          rows: [
            ["Etagen und Stufen", "Jede Etage bedeutet mehr Fläche und mehr Weg."],
            ["Turnus", "Wie oft wir kommen, macht den größten Unterschied."],
            ["Belag", "Glatter Stein geht schneller als rauer Beton oder Holz."],
            ["Nebenflächen", "Keller, Waschraum, Fahrradraum und Fenster kommen dazu, wenn Sie es möchten."],
            ["Mehrere Häuser", "Häuser in derselben Straße lassen sich gut zusammen anfahren."],
          ],
        },
        {
          kind: "text",
          text: "Mehr dazu steht im Ratgeber [Was kostet Treppenhausreinigung?](/wissen/kosten-treppenhausreinigung)",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Wie oft sollte ein Treppenhaus gereinigt werden?",
      answer: "Üblich ist jede Woche oder alle zwei Wochen. Häuser mit viel Betrieb brauchen die wöchentliche Reinigung.",
    },
    {
      question: "Können wir im Winter öfter reinigen lassen?",
      answer: "Ja. Streusplitt und Nässe machen im Winter mehr Arbeit. Wir können den Turnus für diese Monate anpassen.",
    },
    {
      question: "Übernehmen Sie auch Mülltonnen und Garten?",
      answer:
        "Ja. Mit dem [Hausmeisterservice](/leistungen/hausmeisterservice) und der [Grünanlagenpflege](/leistungen/gruenanlagenpflege) bekommen Sie alles rund ums Haus von einem Betrieb.",
    },
    {
      question: "Wie lange dauert eine Treppenhausreinigung?",
      answer:
        "Nach Richtwerten der RAL-Gütegemeinschaft dauern 60 Quadratmeter Treppenhaus etwa 18 bis 28 Minuten. Fenster, Keller und Anfahrt kommen dazu. Wie Sie nachrechnen, steht im [Ratgeber zu den Kosten](/wissen/kosten-treppenhausreinigung).",
    },
    {
      question: "Gehört der Gehweg vor dem Haus dazu?",
      answer: "Auf Wunsch ja. Dann reinigen wir ihn am selben Termin wie das Treppenhaus. Für Schnee und Eis gibt es den [Winterdienst](/leistungen/winterdienst).",
    },
    {
      question: "Wie lange läuft der Vertrag?",
      answer: "Laufzeit und Kündigung stehen im Angebot. Sie sehen beides, bevor Sie sich entscheiden.",
    },
    {
      question: "Wer putzt bei Urlaub oder Krankheit?",
      answer: "Vor dem Start halten wir schriftlich fest, wie es bei Urlaub oder Krankheit weitergeht.",
    },
  ],
  related: {
    items: [
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Treppenhaus, Hausmeisterservice und Grünpflege von einem Betrieb." },
      { href: "/leistungen/hausmeisterservice", title: "Hausmeisterservice", line: "Mülltonnen, Kontrollgänge und kleine Arbeiten." },
      { href: "/wissen/kehrwoche", title: "Ratgeber: Kehrwoche", line: "Wer putzen muss und wann eine Firma übernehmen darf." },
    ],
  },
  cta: { title: "Wie viele Etagen hat Ihr Haus?", text: "Schreiben Sie uns, wie viele Etagen und Wohnungen es sind und wie oft wir kommen sollen. Besichtigung und Angebot sind kostenlos und unverbindlich.", photo: false },
  updatedAt: "2027-01-01",
};
