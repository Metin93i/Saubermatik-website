import type { AudienceContent } from "@/content/types";

/** Nur Leistungen, die es für Privathäuser schon auf den Leistungsseiten gibt. Gartenpflege: bestätigt vom Inhaber am 01.01.2027. Eine wöchentliche Haushaltshilfe steht hier bewusst nicht. */
export const privat: AudienceContent = {
  slug: "privathaushalte",
  path: "/zielgruppen/privathaushalte",
  serviceType: "Reinigung für Privathaushalte",
  wo: "Wo kommen wir zu Ihnen nach Hause?",
  meta: {
    title: "Reinigung für Privathaushalte im Zollernalbkreis",
    absoluteTitle: true,
    description:
      "Fenster putzen, Gartenpflege, Raffstores, Grundreinigung beim Umzug und Entrümpelung: für Haus und Wohnung im Zollernalbkreis. Angebot kostenlos.",
  },
  crumb: "Privathaushalte",
  h1: "Reinigung für Haus und Wohnung",
  lead:
    "Saubermatik Reinigungsservice kommt im Zollernalbkreis, in Rottweil und Umgebung auch zu Privatkunden. Wir putzen Fenster, pflegen den Garten und reinigen Wohnungen beim Umzug. Auch Raffstores und Entrümpelung übernehmen wir.",
  bild: { modell: "raffstore" },
  bewertung: true,
  facts: [
    { term: "Für wen", text: "Eigentümer und Mieter" },
    { term: "Termine", text: "Einmalig oder zu festen Zeiten im Jahr" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung" },
    { term: "Angebot", text: "Kostenlos und unverbindlich" },
  ],
  fotos: ["glasStange", "gruenpflege", "raffstoreTropfen"],
  sections: [
    {
      id: "leistungen",
      title: "Was wir bei Ihnen zu Hause übernehmen",
      blocks: [
        {
          kind: "links",
          items: [
            { href: "/leistungen/fenster-glasreinigung", title: "Fenster putzen", line: "Innen und außen, auf Wunsch mit Rahmen und Fensterbank." },
            { href: "/leistungen/gruenanlagenpflege", title: "Garten pflegen", line: "Rasen mähen, Hecken schneiden und Laub aufnehmen." },
            { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstores und Jalousien reinigen", line: "Mit weichen Bürsten, ohne Hochdruck." },
            { href: "/leistungen/grundreinigung", title: "Grundreinigung beim Umzug", line: "Vor dem Einzug, nach dem Auszug oder nach einem Umbau." },
            { href: "/leistungen/entruempelung", title: "Entrümpelung und Haushaltsauflösung", line: "Wohnung, Haus, Keller oder Garage, besenrein übergeben." },
          ],
        },
      ],
    },
    {
      id: "termine",
      title: "Einmalig oder zu festen Terminen",
      blocks: [
        {
          kind: "text",
          text: [
            "Vieles machen wir einmal, zum Beispiel vor einem Umzug. Fenster, Raffstores und Garten übernehmen wir auf Wunsch zu festen Terminen im Jahr. Dann müssen Sie nicht mehr daran denken.",
            "Lassen Sie Fenster und Raffstores am besten am selben Tag reinigen. Wir fahren dann nur einmal an.",
          ],
        },
        {
          kind: "tabelle",
          caption: "Orientierung: Abstände am Wohnhaus",
          head: ["Was", "Wie oft"],
          rows: [
            ["Fenster", "Zwei- bis viermal im Jahr"],
            ["Raffstores", "Ein- bis zweimal im Jahr"],
            ["Hecke", "Starker Rückschnitt nur von Oktober bis Februar, leichter Formschnitt auch im Sommer"],
            ["Grundreinigung", "Bei Bedarf, zum Beispiel beim Umzug"],
          ],
        },
      ],
    },
    {
      id: "angebot",
      title: "So kommen Sie zu Ihrem Angebot",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: [
            "Schreiben Sie uns kurz, worum es geht. Fotos helfen, zum Beispiel eines vom ganzen Haus und eines aus der Nähe. Bei Raffstores brauchen wir die Anzahl und das Stockwerk, beim Garten ein Foto von Rasen und Hecke.",
            "Danach sehen wir uns alles vor Ort an. Das ist kostenlos. Sie bekommen ein schriftliches Angebot und entscheiden in Ruhe.",
          ],
        },
      ],
    },
    {
      id: "steuer",
      title: "Kann ich die Kosten von der Steuer absetzen?",
      blocks: [
        {
          kind: "text",
          text: "Oft ja, wenn Sie selbst in dem Haus oder in der Wohnung leben. Reinigung und Gartenpflege im eigenen Haushalt zählen zu den haushaltsnahen Dienstleistungen.",
        },
        {
          kind: "angaben",
          items: [
            { term: "Wie viel", text: "20 Prozent der Arbeitskosten, höchstens 4.000 Euro im Jahr. Bei 100 Euro Arbeitskosten sinkt Ihre Steuer also um 20 Euro." },
            { term: "Was Sie brauchen", text: "Eine Rechnung. Und Sie müssen überweisen. Bar bezahlt zählt nicht." },
            { term: "Garten", text: "Rasen mähen und Hecken schneiden zählen dazu. Einen Garten neu anlegen zählt nicht als Pflege, dafür gelten andere Regeln." },
            { term: "Umzug und Entrümpelung", text: "Ob es auch hier gilt, hängt vom Fall ab. Das sagt Ihnen Ihr Steuerbüro." },
          ],
        },
        {
          kind: "quellen",
          stand: "Januar 2027",
          items: [
            { href: "https://www.gesetze-im-internet.de/estg/__35a.html", title: "§ 35a Einkommensteuergesetz" },
            {
              href: "https://fm.baden-wuerttemberg.de/fileadmin/redaktion/m-fm/intern/Publikationen/171115_FM_A_Tipp_Haushaltsn-Beschaeft_INTERNET.pdf",
              title: "Finanzministerium Baden-Württemberg: Steuertipp zu haushaltsnahen Dienstleistungen, Oktober 2017 (PDF)",
            },
          ],
          zusatz: "Das ist eine Übersicht und keine Steuerberatung.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Kommen Sie auch für ein einzelnes Haus?",
      answer: "Ja, im Zollernalbkreis, in Rottweil und Umgebung. Am besten verbinden Sie mehrere Arbeiten, zum Beispiel Fenster und Garten.",
    },
    {
      question: "Kümmern Sie sich auch um meinen Garten?",
      answer: "Ja. Wir mähen Rasen, schneiden Hecken und nehmen Laub auf, einmalig oder über das ganze Jahr. Mehr steht auf der Seite [Gartenpflege](/leistungen/gruenanlagenpflege#privathaus).",
    },
    {
      question: "Muss jemand zu Hause sein?",
      answer:
        "Für die Außenseiten der Fenster und den Garten meist nicht. Die Fenster müssen geschlossen sein und wir müssen ans Haus kommen. Ein Wasseranschluss draußen hilft. Für innen vereinbaren wir einen Termin oder eine Schlüsselübergabe.",
    },
    {
      question: "Was kostet es, die Fenster putzen zu lassen?",
      answer:
        "Das hängt von Glasfläche, Höhe und Zugang ab. Den Preis nennen wir, wenn wir das Haus kennen. Welche Punkte zählen, steht auf der Seite [Fenster- und Glasreinigung](/leistungen/fenster-glasreinigung#kosten).",
    },
    {
      question: "Reinigen Sie die Wohnung vor der Übergabe?",
      answer:
        "Ja, nach dem Auszug oder vor dem Einzug. Müssen die Räume erst leer werden, übernehmen wir auch die [Entrümpelung](/leistungen/entruempelung).",
    },
    {
      question: "Muss ich beim Auszug die Fenster putzen?",
      answer: "In der Regel nicht, wenn nur „besenrein“ vereinbart ist. Steht im Mietvertrag mehr, kommt es auf den Wortlaut an. Auf Wunsch übernehmen wir die Reinigung vor der Übergabe.",
    },
  ],
  related: {
    items: [
      { href: "/wissen/raffstore-reinigen", title: "Ratgeber: Raffstore reinigen", line: "Was Sie selbst tun können und was die Hersteller sagen." },
      { href: "/wissen/reinwasser-verfahren", title: "Ratgeber: Reinwasser-Verfahren", line: "Wie es wirkt, was es kann und wo es nicht passt." },
      { href: "/ueber-uns", title: "Über uns", line: "Ein Betrieb aus Meßstetten." },
    ],
  },
  cta: { title: "Was sollen wir für Sie übernehmen?", text: "Schreiben Sie uns Ort und Aufgabe. Besichtigung und Angebot sind kostenlos und unverbindlich.", photo: "raffstoreEinsatz" },
  updatedAt: "2027-01-02",
};
