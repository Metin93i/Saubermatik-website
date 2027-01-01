import type { ServiceContent } from "@/content/types";

export const gruen: ServiceContent = {
  slug: "gruenanlagenpflege",
  path: "/leistungen/gruenanlagenpflege",
  serviceType: "Gartenpflege und Grünanlagenpflege",
  wo: "Wo pflegen wir Gärten und Außenanlagen?",
  meta: {
    title: "Gartenpflege und Grünanlagenpflege im Zollernalbkreis",
    absoluteTitle: true,
    description:
      "Gartenpflege und Grünanlagenpflege für Privathäuser, Wohnanlagen und Firmen: Rasen, Hecken, Beete, Wege und Laub. Ohne Herbizide. Angebot kostenlos.",
  },
  crumb: "Grünanlagenpflege",
  h1: "Gartenpflege und Grünanlagenpflege",
  lead:
    "Saubermatik Reinigungsservice pflegt Gärten im Zollernalbkreis, in Rottweil und Umgebung, für Privathäuser, Wohnanlagen und Firmen. Wir kümmern uns um Rasen, Hecken, Beete und Laub, nach Jahresplan oder einmalig.",
  bild: { scene: "objekt-gruen" },
  facts: [
    { term: "Für wen", text: "Privathäuser, Wohnanlagen, Hausverwaltungen und Firmen" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung" },
    { term: "Wildkraut", text: "Mechanisch oder thermisch, ohne Herbizide" },
    { term: "Zeitraum", text: "Nach Jahresplan oder einmalig, zum Beispiel für den Heckenschnitt" },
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
            ["Winter", "Starker Rückschnitt von Hecken und Sträuchern bis Ende Februar"],
          ],
        },
        {
          kind: "text",
          text: "Der Plan richtet sich nach Fläche, Bepflanzung und Nutzung. Auf der Alb beginnt die Saison später als im Neckartal. Auch das planen wir ein.",
        },
      ],
    },
    {
      id: "privathaus",
      title: "Gartenpflege am eigenen Haus",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir kommen auch zu einem einzelnen Haus. Sie können uns für einen Termin holen, zum Beispiel für den Heckenschnitt. Oder wir pflegen den Garten über das ganze Jahr.",
            "Leben Sie selbst in dem Haus, können Sie einen Teil der Arbeitskosten oft von der Steuer absetzen. Wie das geht, steht auf der Seite [Privathaushalte](/zielgruppen/privathaushalte#steuer).",
          ],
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
        { kind: "fotos", photos: ["gruenpflege", "rasenpflege"] },
      ],
    },
    {
      id: "ablauf",
      title: "So starten wir",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir gehen mit Ihnen durch den Garten oder über die Anlage und nehmen Flächen, Hecken und Beete auf. Danach bekommen Sie ein Angebot für das ganze Jahr oder für den einzelnen Termin. Bei einem Jahresplan kommen wir in den vereinbarten Abständen. Je nach Wetter verschieben wir einen Termin um ein paar Tage.",
            "Auf Wunsch besprechen wir einmal im Jahr, was gut lief und was sich ändern soll. Mehr dazu lesen Sie unter [So arbeiten wir](/qualitaetsmanagement).",
          ],
        },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet Grünanlagenpflege?",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Der Preis der Gartenpflege hängt von der Größe der Fläche ab und davon, wie gepflegt sie aussehen soll. Zum Vergleich: Mieter in Deutschland zahlten 2024 für die Gartenpflege im Schnitt 0,15 Euro im Monat je Quadratmeter Wohnfläche. Gemeint ist die Fläche der Wohnung, nicht die des Gartens. Das ist ein Durchschnitt und nicht unser Preis.",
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
        {
          kind: "quellen",
          stand: "Januar 2027",
          items: [{ href: "https://mieterbund.de/app/uploads/2025/12/20251218-3.pdf", title: "Deutscher Mieterbund: Betriebskostenspiegel für 2024 (PDF)" }],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Pflegen Sie auch private Gärten?",
      answer: "Ja. Wir mähen Rasen, schneiden Hecken, halten Beete in Ordnung und nehmen Laub auf. Am besten schicken Sie uns vorab ein Foto vom Garten.",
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
      { href: "/leistungen/hausmeisterservice", title: "Hausmeisterservice", line: "Kontrollgänge, Mülltonnen und kleine Arbeiten." },
      { href: "/zielgruppen/privathaushalte", title: "Für Privathaushalte", line: "Was wir an Haus und Wohnung noch übernehmen." },
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Alles rund um das Haus von einem Betrieb." },
    ],
  },
  cta: {
    title: "Sollen wir uns Ihren Garten ansehen?",
    text: "Privathaus, Wohnanlage oder Firma: Besichtigung und Angebot sind kostenlos und unverbindlich.",
    photo: false,
  },
  updatedAt: "2027-01-01",
};
