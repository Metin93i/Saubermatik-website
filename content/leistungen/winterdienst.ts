import type { ServiceContent } from "@/content/types";

export const winter: ServiceContent = {
  slug: "winterdienst",
  path: "/leistungen/winterdienst",
  serviceType: "Winterdienst",
  meta: {
    title: "Winterdienst im Zollernalbkreis",
    description:
      "Winterdienst für Hausverwaltungen und Firmen: Räumen und Streuen nach schriftlichem Plan mit Flächen, Zeiten und Streumittel. Jetzt für den Winter anfragen.",
  },
  crumb: "Winterdienst",
  h1: "Winterdienst",
  lead:
    "Wir räumen und streuen Gehwege, Zufahrten, Eingänge und Parkflächen für Hausverwaltungen und Firmen im Zollernalbkreis und in der Nachbarschaft. Wann wir ausrücken, welche Flächen zuerst dran sind und welches Streumittel wir nutzen, steht vorher in einem schriftlichen Plan. Die Räum- und Streupflicht übernehmen wir nach schriftlicher Vereinbarung.",
  bild: { scene: "objekt-winter" },
  facts: [
    { term: "Für wen", text: "Hausverwaltungen, WEG und Firmen" },
    { term: "Grundlage", text: "Schriftliche Vereinbarung mit Plan" },
    { term: "Nachweis", text: "Protokoll als PDF, Umfang je Objekt" },
    { term: "Anfragen", text: "Am besten vor dem ersten Schnee" },
  ],
  sections: [
    {
      id: "plan",
      title: "Was steht im Winterdienstplan?",
      blocks: [
        {
          kind: "angaben",
          items: [
            { term: "Flächen", text: "Gehweg, Zufahrt, Eingang, Parkplatz. Mit Reihenfolge: Was muss zuerst frei sein?" },
            { term: "Auslöser", text: "Wir rücken nach vereinbarten Kriterien aus." },
            { term: "Zeiten", text: "Wir arbeiten in schriftlich vereinbarten Einsatzfenstern." },
            { term: "Streumittel", text: "Nach örtlicher Satzung und Vorgabe des Auftraggebers." },
            { term: "Schnee", text: "Wohin er geschoben wird. So bleiben Eingänge, Abläufe und Stellplätze frei." },
            { term: "Nachweis", text: "Was wann geräumt und gestreut wurde. Als Protokoll (PDF), Umfang je Objekt." },
          ],
        },
      ],
    },
    {
      id: "pflicht",
      title: "Wer muss räumen und wer haftet?",
      blocks: [
        {
          kind: "text",
          text: [
            "Die Gemeinden legen in einer Satzung fest, wer die Gehwege räumt und bis wann. Meist sind das die Eigentümer der angrenzenden Grundstücke. Für Wege auf dem eigenen Grundstück ist ebenfalls der Eigentümer verantwortlich.",
            "Diese Aufgabe kann man an eine Firma übertragen. Ganz los wird man sie nicht:",
          ],
        },
        {
          kind: "hinweis",
          text: "Die Verkehrssicherungspflicht übernehmen wir nur auf Grundlage einer klaren schriftlichen Vereinbarung. Ihre Kontroll- und Überwachungspflicht als Auftraggeber bleibt bestehen.",
        },
        {
          kind: "text",
          text: "Welche Uhrzeiten in den Städten der Region gelten, steht im [Ratgeber zur Räum- und Streupflicht](/wissen/raeum-und-streupflicht).",
        },
      ],
    },
    {
      id: "ablauf",
      title: "So kommen Sie gut durch den Winter",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Anfragen", text: "Nennen Sie uns die Adresse und die Flächen. Am besten im Spätsommer oder Herbst." },
            { title: "Ansehen", text: "Wir prüfen Wege, Gefälle, Engstellen und Platz für den Schnee." },
            { title: "Vereinbaren", text: "Plan, Kriterien, Zeiten und Vertretung halten wir schriftlich fest." },
            { title: "Räumen und streuen", text: "Bei Schnee und Glätte arbeiten wir nach dem vereinbarten Plan. Auf Wunsch bekommen Sie ein Protokoll als PDF." },
          ],
        },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet Winterdienst?",
      blocks: [
        {
          kind: "text",
          text: "Winterdienst hat zwei Teile: die Bereitschaft in den vereinbarten Einsatzfenstern und die Einsätze selbst. Wie beides abgerechnet wird, steht im Angebot.",
        },
        {
          kind: "tabelle",
          caption: "Was den Preis des Winterdienstes bestimmt",
          head: ["Punkt", "Warum er zählt"],
          rows: [
            ["Fläche und Art", "Ein breiter Parkplatz geht schneller als ein schmaler Weg mit Stufen."],
            ["Lage", "Auf der Alb liegt öfter Schnee als im Neckartal."],
            ["Zeiten", "Je früher die Wege frei sein müssen, desto enger wird die Planung."],
            ["Streumittel", "Splitt muss im Frühjahr wieder aufgenommen werden."],
            ["Entfernung", "Mehrere Häuser in einer Straße lassen sich gut verbinden."],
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
      question: "Sind Sie rund um die Uhr in Bereitschaft?",
      answer:
        "Nein. Einsatzfenster und Fertigstellungszeiten vereinbaren wir je Objekt schriftlich. So wissen beide Seiten, wann die Wege frei sein sollen.",
    },
    {
      question: "Räumen Sie auch an Sonn- und Feiertagen?",
      answer:
        "Die Räumpflicht gilt auch an diesen Tagen, meist ab einer späteren Uhrzeit. Ob und wann wir dann kommen, legen wir in den Einsatzfenstern fest. Sagen Sie uns gleich in der Anfrage, was Sie brauchen.",
    },
    {
      question: "Was ist, wenn jemand krank wird?",
      answer: "Vertretung und Kapazität regeln wir vor Leistungsbeginn schriftlich.",
    },
    {
      question: "Kann ich auch mitten im Winter anfragen?",
      answer: "Ja. Ob es klappt, hängt von Lage und freier Kapazität ab. Das sagen wir Ihnen gleich.",
    },
    {
      question: "Womit wird gestreut?",
      answer:
        "Das richtet sich nach der örtlichen Satzung und nach Ihrer Vorgabe. Viele Gemeinden schränken Salz ein. Dann nutzt man Splitt oder andere abstumpfende Mittel.",
    },
    {
      question: "Reinigen Sie danach auch das Treppenhaus?",
      answer: "Ja. Splitt und Nässe landen im Eingang. Wir können die [Treppenhausreinigung](/leistungen/treppenhausreinigung) im Winter öfter einplanen.",
    },
  ],
  related: {
    items: [
      { href: "/wissen/raeum-und-streupflicht", title: "Ratgeber: Räum- und Streupflicht", line: "Zeiten und Regeln in den Städten der Region." },
      { href: "/leistungen/gruenanlagenpflege", title: "Grünanlagenpflege", line: "Für den Rest des Jahres." },
      { href: "/leistungen/hausmeisterservice", title: "Hausmeisterservice", line: "Kontrollgänge und kleine Arbeiten am Objekt." },
    ],
  },
  cta: { title: "Welche Wege müssen frei sein?", text: "Nennen Sie uns Adresse und Flächen. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
