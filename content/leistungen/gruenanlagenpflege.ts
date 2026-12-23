import type { ServiceContent } from "@/content/types";

export const gruen: ServiceContent = {
  slug: "gruenanlagenpflege",
  path: "/leistungen/gruenanlagenpflege",
  serviceType: "Grünanlagenpflege",
  meta: {
    title: "Grünanlagenpflege im Zollernalbkreis",
    description:
      "Grünanlagenpflege für Wohnanlagen und Firmen: Rasen, Hecken, Beete, Wege und Laub nach einem Jahresplan. Ohne Herbizide. Besichtigung und Angebot kostenlos.",
  },
  crumb: "Grünanlagenpflege",
  h1: "Grünanlagenpflege",
  lead:
    "Wir pflegen die Außenanlagen von Wohnanlagen und Firmen im Zollernalbkreis und in der Nachbarschaft: Rasen, Hecken, Beete, Wege und Laub. Grundlage ist ein Jahresplan, den wir mit Ihnen abstimmen. So wissen Sie, was wann gemacht wird. Auf Wunsch übernehmen wir im Winter auch das Räumen und Streuen.",
  bild: { scene: "objekt-gruen" },
  facts: [
    { term: "Für wen", text: "Wohnanlagen, Hausverwaltungen und Firmen" },
    { term: "Grundlage", text: "Ein Jahresplan für Ihre Anlage" },
    { term: "Wildkraut", text: "Mechanisch oder thermisch, ohne Herbizide" },
    { term: "Im Winter", text: "Räumen und Streuen auf Wunsch" },
  ],
  sections: [
    {
      id: "jahr",
      title: "Was wird wann gemacht?",
      blocks: [
        {
          kind: "tabelle",
          caption: "Grünpflege über das Jahr",
          head: ["Zeit", "Typische Arbeiten"],
          rows: [
            ["Frühjahr", "Winterlaub und Äste aufnehmen, Rasen vertikutieren, erster Schnitt, Beete und Kanten in Ordnung bringen"],
            ["Sommer", "Rasen regelmäßig mähen, Kanten schneiden, Hecken in Form halten, Wildkraut in Beeten und Fugen entfernen"],
            ["Herbst", "Laub auf Wegen und Rasen aufnehmen, letzte Schnitte, Sträucher ab Oktober zurückschneiden"],
            ["Winter", "Rückschnitt bis Ende Februar, dazu auf Wunsch [Winterdienst](/leistungen/winterdienst)"],
          ],
        },
        {
          kind: "text",
          text: "Der Plan richtet sich nach Fläche, Bepflanzung und Nutzung. Auf der Alb beginnt die Saison später als im Neckartal. Auch das planen wir ein.",
        },
      ],
    },
    {
      id: "hecken",
      title: "Wann darf man Hecken schneiden?",
      blocks: [
        {
          kind: "text",
          text: [
            "Starker Rückschnitt ist nur von Oktober bis Februar erlaubt. So steht es in § 39 des Bundesnaturschutzgesetzes. Die Regel schützt vor allem brütende Vögel.",
            "Vom 1. März bis 30. September sind nur schonende Form- und Pflegeschnitte möglich. Wir planen den großen Schnitt deshalb in den Winter und halten die Hecke im Sommer nur in Form.",
          ],
        },
      ],
    },
    {
      id: "wildkraut",
      title: "Wildkraut ohne Herbizide",
      blocks: [
        {
          kind: "text",
          text: "Wildkraut entfernen wir mechanisch oder thermisch, ohne Herbizide. Auf befestigten Flächen sind Herbizide ohnehin verboten (§ 12 Abs. 2 PflSchG). Das gilt auch für Hof, Weg und Garagenzufahrt.",
        },
        { kind: "foto", photo: "gruenpflege" },
      ],
    },
    {
      id: "ablauf",
      title: "So starten wir",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Ansehen", text: "Wir gehen über die Anlage und nehmen Flächen, Hecken und Beete auf." },
            { title: "Jahresplan", text: "Sie bekommen ein Angebot mit den Arbeiten für das ganze Jahr." },
            { title: "Pflege", text: "Wir kommen in den vereinbarten Abständen. Je nach Wetter verschieben wir einen Termin um ein paar Tage." },
            { title: "Jahresgespräch", text: "Auf Wunsch besprechen wir einmal im Jahr, was gut lief und was sich ändern soll." },
          ],
        },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet Grünanlagenpflege?",
      blocks: [
        {
          kind: "text",
          text: "Das hängt von der Anlage ab und davon, wie gepflegt sie aussehen soll.",
        },
        {
          kind: "tabelle",
          caption: "Was den Preis der Grünanlagenpflege bestimmt",
          head: ["Punkt", "Warum er zählt"],
          rows: [
            ["Rasenfläche", "Eine große freie Fläche geht schneller als viele kleine Streifen."],
            ["Hecken", "Länge und Höhe bestimmen den Aufwand."],
            ["Beete", "Beete mit viel offenem Boden brauchen öfter Pflege."],
            ["Hang und Zugang", "Steile Flächen und enge Wege kosten Zeit."],
            ["Abstände", "Wer es immer kurz und ordentlich möchte, braucht mehr Termine."],
          ],
        },
        {
          kind: "hinweis",
          text: "Ob die Kosten umlagefähig sind, richtet sich nach Mietvertrag und § 2 BetrKV.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Kann ich Grünpflege und Winterdienst zusammen vergeben?",
      answer:
        "Ja. Beides lässt sich in einer Vereinbarung bündeln. So kommen sich Laubarbeiten und Schneeräumen nicht in die Quere. Die Übernahme der Räum- und Streupflicht regeln wir schriftlich.",
    },
    {
      question: "Was passiert mit Rasenschnitt und Laub?",
      answer: "Ob wir das Schnittgut mitnehmen oder auf dem Grundstück lassen, legen wir im Angebot fest.",
    },
    {
      question: "Prüfen Sie auch Spielplätze?",
      answer: "Nein. Wir pflegen das Grün rund um Spielflächen. Eine Spielplatzinspektion machen wir nicht.",
    },
    {
      question: "Übernehmen Sie auch einmalige Einsätze?",
      answer: "Ja, zum Beispiel einen Heckenschnitt oder das Laub im Herbst. Schreiben Sie uns einfach, worum es geht.",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/winterdienst", title: "Winterdienst", line: "Dieselben Wege, nur mit Schnee." },
      { href: "/leistungen/hausmeisterservice", title: "Hausmeisterservice", line: "Kontrollgänge, Mülltonnen und kleine Arbeiten." },
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Alles rund um das Haus von einem Betrieb." },
    ],
  },
  cta: { title: "Sollen wir uns Ihre Anlage ansehen?" },
  updatedAt: "2026-12-23",
};
