import type { ServiceContent } from "@/content/types";

export const winter: ServiceContent = {
  slug: "winterdienst",
  path: "/leistungen/winterdienst",
  serviceType: "Winterdienst",
  wo: "Wo übernehmen wir den Winterdienst?",
  meta: {
    title: "Winterdienst im Zollernalbkreis",
    description:
      "Winterdienst für Hausverwaltungen und Firmen: Räumen und Streuen nach schriftlichem Plan. Ob es klappt, hängt von Lage und freier Kapazität ab.",
  },
  crumb: "Winterdienst",
  h1: "Winterdienst",
  lead:
    "Saubermatik räumt und streut Gehwege, Zufahrten und Parkflächen für Hausverwaltungen und Firmen. Flächen, Zeiten und Streumittel stehen vorher in einem Plan. Die Räum- und Streupflicht übernehmen wir nach schriftlicher Vereinbarung.",
  bild: { modell: "winter" },
  facts: [
    { term: "Für wen", text: "Hausverwaltungen, WEG, Vermieter und Firmen" },
    { term: "Grundlage", text: "Schriftliche Vereinbarung mit Plan" },
    { term: "Nachweis", text: "Protokoll als PDF, Umfang je Objekt" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung" },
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
      blocks: [
        {
          kind: "text",
          text: [
            "Fragen Sie am besten im Spätsommer oder Herbst an. Nennen Sie uns Adresse und Flächen. Ein Lageplan oder Fotos zeigen uns Wege, Gefälle, Engstellen und den Platz für den Schnee.",
            "Plan, Kriterien, Zeiten und Vertretung halten wir schriftlich fest. Bei Schnee und Glätte arbeiten wir danach. Auf Wunsch bekommen Sie ein Protokoll als PDF.",
          ],
        },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet Winterdienst?",
      knopf: true,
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
        "Nur wenn wir es vorher schriftlich vereinbaren. Die Räumpflicht gilt auch an diesen Tagen. Der Gehweg muss dann meist etwas später frei sein, je nach Stadt bis 8, 8.30 oder 9 Uhr. Sagen Sie uns gleich in der Anfrage, was Sie brauchen.",
    },
    {
      question: "Was ist, wenn jemand krank wird?",
      answer: "Vor dem Start halten wir schriftlich fest, wie es bei Urlaub oder Krankheit weitergeht.",
    },
    {
      question: "Kann ich auch mitten im Winter anfragen?",
      answer: "Anfragen können Sie jederzeit. Planen sollte man den Winterdienst aber im Sommer oder Herbst davor. Deshalb können wir einen Start mitten im Winter nicht zusagen.",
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
  cta: { title: "Welche Wege müssen frei sein?", text: "Nennen Sie uns Adresse und Flächen. Das Angebot ist kostenlos und unverbindlich.", photo: false },
  updatedAt: "2027-01-02",
};
