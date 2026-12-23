import type { ServiceContent } from "@/content/types";

export const fenster: ServiceContent = {
  slug: "fenster-glasreinigung",
  path: "/leistungen/fenster-glasreinigung",
  serviceType: "Fensterreinigung und Glasreinigung",
  meta: {
    title: "Fenster- und Glasreinigung im Zollernalbkreis",
    description:
      "Fenster und Glasfassaden reinigen lassen: außen mit Teleskopstange und entmineralisiertem Wasser, innen von Hand, auf Wunsch mit Rahmen. Angebot kostenlos.",
  },
  crumb: "Fenster- und Glasreinigung",
  h1: "Fenster- und Glasreinigung",
  lead:
    "Wir reinigen Fenster, Schaufenster und Glasfassaden an Firmengebäuden, Praxen, Wohnanlagen und Privathäusern. Außen arbeiten wir mit Teleskopstange und entmineralisiertem Wasser, oft direkt vom Boden aus. Innen reinigen wir von Hand mit Einwascher und Abzieher. Rahmen, Falze und Fensterbänke nehmen wir auf Wunsch mit.",
  bild: { scene: "objekt-fenster" },
  facts: [
    { term: "Für wen", text: "Firmen, Hausverwaltungen und Privathäuser" },
    { term: "Höhenarbeit", text: "Geschult nach DGUV 112-198/199" },
    { term: "Gebiet", text: "Zollernalbkreis und Nachbarschaft, größere Aufträge auch weiter weg" },
    { term: "Angebot", text: "Kostenlos und unverbindlich" },
  ],
  sections: [
    {
      id: "verfahren",
      title: "Welches Verfahren passt zu Ihrem Glas?",
      blocks: [
        {
          kind: "text",
          text: "Wir nutzen zwei Verfahren. Welches passt, hängt von Höhe, Lage und Größe der Scheiben ab. Oft kombinieren wir beide.",
        },
        {
          kind: "tabelle",
          caption: "Zwei Verfahren der Glasreinigung im Vergleich",
          head: ["", "Reinwasser mit Teleskopstange", "Einwascher und Abzieher"],
          rows: [
            ["Wo", "Außen, auch an hohen Fenstern und Glasfassaden", "Innen, an Türen, Schaufenstern und Trennwänden aus Glas"],
            ["Wie", "Eine Bürste löst den Schmutz. Entmineralisiertes Wasser spült ihn ab.", "Wir waschen das Glas ein und ziehen es von Hand ab."],
            ["Danach", "Das Glas trocknet von selbst, in der Regel ohne Kalkflecken.", "Kanten und Fensterbank wischen wir trocken."],
          ],
        },
        {
          kind: "text",
          text: "Wie entmineralisiertes Wasser wirkt, lesen Sie im [Ratgeber zum Reinwasser-Verfahren](/wissen/reinwasser-verfahren).",
        },
      ],
    },
    {
      id: "hoehe",
      title: "Kommen Sie auch an hohe Fenster?",
      blocks: [
        {
          kind: "text",
          text: [
            "Viele hohe Flächen reinigen wir mit der Teleskopstange vom Boden aus. Ob das bei Ihrem Gebäude geht, sehen wir bei der Besichtigung. Es hängt von der Höhe, vom Zugang und vom Untergrund ab.",
            "Arbeiten in der Höhe führen wir mit persönlicher Schutzausrüstung gegen Absturz aus. Dafür sind wir geschult nach DGUV 112-198 und DGUV 112-199.",
          ],
        },
        { kind: "foto", photo: "fensterfront", caption: "Reinigung mit der Teleskopstange an einem Gewerbegebäude." },
      ],
    },
    {
      id: "ablauf",
      title: "So läuft die Fensterreinigung ab",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Ansehen", text: "Wir klären Höhe, Zugang und Zustand der Fenster. Danach bekommen Sie ein schriftliches Angebot." },
            { title: "Termin", text: "Wir legen eine Zeit fest, die zu Ihrem Betrieb oder zu Ihrem Haus passt." },
            { title: "Reinigen", text: "Erst Rahmen und Falze, wenn sie dazugehören. Dann das Glas, zum Schluss die Fensterbänke." },
            { title: "Nachsehen", text: "Streifenfreiheit prüfen wir selbst und arbeiten nach. Eine Garantiezusage geben wir nicht." },
          ],
        },
      ],
    },
    {
      id: "wie-oft",
      title: "Wie oft sollten Fenster gereinigt werden?",
      blocks: [
        {
          kind: "text",
          text: "Das hängt von der Lage und der Nutzung ab. Diese Werte sind eine Orientierung für den Start:",
        },
        {
          kind: "tabelle",
          caption: "Orientierung: Abstände für die Fensterreinigung",
          head: ["Gebäude", "Abstand"],
          rows: [
            ["Laden und Schaufenster", "Ein- bis zweimal im Monat"],
            ["Praxis und Kanzlei", "Alle vier bis zwölf Wochen"],
            ["Bürogebäude", "Etwa einmal im Quartal"],
            ["Halle und Werkstatt", "Etwa zweimal im Jahr"],
            ["Wohnhaus", "Zwei- bis viermal im Jahr"],
          ],
        },
        { kind: "text", text: "An einer viel befahrenen Straße oder neben einer Baustelle darf es öfter sein." },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet die Fensterreinigung?",
      blocks: [
        {
          kind: "text",
          text: "Einen Preis je Fenster nennen wir erst, wenn wir das Gebäude kennen. Diese Punkte bestimmen Ihr Angebot:",
        },
        {
          kind: "tabelle",
          caption: "Was den Preis der Fensterreinigung bestimmt",
          head: ["Punkt", "Warum er zählt"],
          rows: [
            ["Glasfläche und Teilung", "Eine große Scheibe geht schneller als viele kleine mit Sprossen."],
            ["Höhe und Zugang", "Freier Boden vor dem Fenster spart Zeit. Beete, Dächer und Treppen kosten Zeit."],
            ["Nur außen oder auch innen", "Innen müssen oft erst Möbel oder Pflanzen zur Seite."],
            ["Rahmen und Falze", "Das ist Handarbeit. Oft reicht es, sie seltener zu reinigen als das Glas."],
            ["Turnus", "Regelmäßig gereinigtes Glas ist schneller sauber."],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Reinigen Sie auch die Rahmen?",
      answer: "Ja, wenn Sie es möchten. Rahmen, Falze und Fensterbänke stehen dann ausdrücklich im Angebot.",
    },
    {
      question: "Muss jemand da sein, wenn Sie kommen?",
      answer:
        "Für die Außenseiten meist nicht. Die Fenster müssen geschlossen sein und wir müssen ans Gebäude kommen. Ein Wasseranschluss am Gebäude hilft. Für die Innenseiten vereinbaren wir einen Termin oder eine Schlüsselübergabe.",
    },
    {
      question: "Was passiert bei schlechtem Wetter?",
      answer: "Bei Frost, Sturm oder starkem Regen verschieben wir den Termin gemeinsam mit Ihnen.",
    },
    {
      question: "Gibt es feste Termine über das Jahr?",
      answer: "Ja. Wir stimmen die Abstände mit Ihnen ab und schreiben sie ins Angebot. Sie müssen dann nicht mehr daran denken.",
    },
    {
      question: "Kommen Sie auch für ein einzelnes Haus?",
      answer:
        "Ja, im Zollernalbkreis und in der Nachbarschaft. Haben Sie Raffstores oder Jalousien, reinigen wir sie am besten am selben Termin.",
    },
    {
      question: "Kann ich die Kosten von der Steuer absetzen?",
      answer:
        "Oft ja, wenn Sie selbst in dem Haus oder in der Wohnung leben. Fensterputzen zählt zu den haushaltsnahen Dienstleistungen. Sie können 20 Prozent der Arbeitskosten abziehen, höchstens 4.000 Euro im Jahr. Dafür brauchen Sie eine Rechnung und müssen überweisen. Im Zweifel hilft Ihr Steuerbüro.",
    },
    {
      question: "Reinigen Sie auch Raffstores und Jalousien?",
      answer:
        "Ja, das ist unsere Spezialität. Außenliegende Lamellen reinigen wir einzeln mit weichen Bürsten. Mehr dazu steht auf der Seite [Raffstore- und Lamellenreinigung](/leistungen/raffstore-lamellenreinigung).",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstore- und Lamellenreinigung", line: "Der Sonnenschutz vor dem Fenster, Lamelle für Lamelle." },
      { href: "/leistungen/fassadenreinigung", title: "Fassadenreinigung", line: "Für die Flächen zwischen den Fenstern." },
      { href: "/zielgruppen/buero-gewerbe", title: "Büroreinigung und Gewerbereinigung", line: "Glas und laufende Reinigung aus einer Hand." },
    ],
  },
  cta: { title: "Sollen wir uns Ihre Fenster ansehen?" },
  updatedAt: "2026-12-23",
};
