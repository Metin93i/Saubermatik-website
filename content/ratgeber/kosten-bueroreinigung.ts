import type { GuideContent } from "@/content/types";

export const kostenBuero: GuideContent = {
  slug: "kosten-bueroreinigung",
  path: "/wissen/kosten-bueroreinigung",
  line: "Rechenbeispiel mit Marktwerten und Warnzeichen bei billigen Angeboten.",
  meta: {
    title: "Was kostet eine Büroreinigung? Mit Beispiel",
    description:
      "Was eine Büroreinigung im Monat kostet: Rechenbeispiel für 150 Quadratmeter, netto und brutto. Dazu Warnzeichen für zu billige Angebote. Stand Januar 2027.",
  },
  crumb: "Kosten der Büroreinigung",
  h1: "Was kostet eine Büroreinigung?",
  lead:
    "In einem Rechenbeispiel mit Stundensätzen aus dem Jahr 2026 kostet die Reinigung eines Büros mit 150 Quadratmetern etwa 255 bis 460 Euro netto im Monat. Das gilt für zwei Termine pro Woche. Der Preis einer Büroreinigung hängt vor allem von der Zeit und der Zahl der Termine ab.",
  bild: { scene: "objekt-unterhalt" },
  sections: [
    {
      id: "beispiel",
      title: "Was kostet die Reinigung von 150\u00a0m²?",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Die Reinigung eines Büros mit 150 Quadratmetern kostet im Beispiel etwa 130 bis 1.150 Euro netto im Monat. Es kommt darauf an, wie oft gereinigt wird. Zum Büro gehören hier auch Flur, Toiletten und Teeküche.",
        },
        {
          kind: "tabelle",
          caption: "Rechenbeispiel: Kosten der Büroreinigung im Monat bei 150 Quadratmetern, gerundet",
          head: ["Häufigkeit", "Stunden im Monat", "Netto", "Mit 19 Prozent Mehrwertsteuer"],
          rows: [
            ["Einmal pro Woche", "Etwa 4 bis 6", "Etwa 130 bis 230 Euro", "Etwa 155 bis 275 Euro"],
            ["Zweimal pro Woche", "Etwa 8 bis 12", "Etwa 255 bis 460 Euro", "Etwa 305 bis 550 Euro"],
            ["Dreimal pro Woche", "Etwa 12 bis 17", "Etwa 385 bis 690 Euro", "Etwa 460 bis 820 Euro"],
            ["Fünfmal pro Woche", "Etwa 19 bis 29", "Etwa 640 bis 1.150 Euro", "Etwa 765 bis 1.370 Euro"],
          ],
        },
        {
          kind: "hinweis",
          text: "Das ist eine Rechnung mit Marktwerten und kein Preis von Saubermatik Reinigungsservice.",
        },
      ],
    },
    {
      id: "rechnung",
      title: "So ist das Beispiel gerechnet",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Die Kosten der Büroreinigung ergeben sich aus Zeit mal Stundensatz. Für die Zeit gibt es Richtwerte der RAL-Gütegemeinschaft Gebäudereinigung. Sie sagen, wie viele Quadratmeter man in einer Stunde reinigen kann. Fläche geteilt durch Richtwert ergibt die Zeit.",
        },
        {
          kind: "tabelle",
          caption: "Zeit für einen Termin im Beispielbüro",
          head: ["Raum", "Richtwert je Stunde", "Zeit je Termin"],
          rows: [
            ["Büros, 100 Quadratmeter", "160 bis 230 Quadratmeter", "26 bis 38 Minuten"],
            ["Flur, 30 Quadratmeter", "250 bis 650 Quadratmeter", "3 bis 7 Minuten"],
            ["Toiletten, 12 Quadratmeter", "60 bis 120 Quadratmeter", "6 bis 12 Minuten"],
            ["Teeküche, 8 Quadratmeter", "60 bis 120 Quadratmeter", "4 bis 8 Minuten"],
            ["Vorbereitung und Wege im Haus", "Unsere Annahme", "15 Minuten"],
            ["Zusammen", "Summe", "54 bis 80 Minuten"],
          ],
        },
        {
          kind: "angaben",
          items: [
            { term: "Stundensatz", text: "33 bis 40 Euro netto. Diese Spanne nennt CleanCalc, ein Anbieter von Software für Reinigungsfirmen, im August 2026. Auch höhere Sätze kommen vor." },
            { term: "Monat", text: "Im Schnitt 4,33 Wochen. Gerundet wird erst am Ende." },
            { term: "Nicht dabei", text: "Anfahrt, Fenster, Seife und Papier." },
            { term: "Alter der Werte", text: "Die Richtwerte stehen im RAL-Merkblatt, Ausgabe Mai 2011. Sie sind nicht verbindlich." },
          ],
        },
        {
          kind: "text",
          text: "Der Bundesinnungsverband des Gebäudereiniger-Handwerks nennt keine allgemeinen Richtwerte. Er rät, die Zeit für jedes Gebäude einzeln zu ermitteln.",
        },
      ],
    },
    {
      id: "faktoren",
      title: "Was macht die Reinigung günstiger oder teurer?",
      blocks: [
        {
          kind: "text",
          text: "Eine Büroreinigung wird teurer, wenn ein Termin länger dauert oder öfter jemand kommt.",
        },
        {
          kind: "tabelle",
          caption: "Was die Zeit für die Büroreinigung verändert",
          head: ["Punkt", "Geht schneller", "Braucht mehr Zeit"],
          rows: [
            ["Räume", "Freier Boden, wenig Möbel", "Viele Tische, Stühle und Kabel"],
            ["Toiletten", "Ein Raum", "Mehrere Räume, viele Nutzer"],
            ["Wege", "Alles auf einer Etage", "Mehrere Etagen ohne Aufzug"],
            ["Zustand", "Wird schon regelmäßig gereinigt", "Alter Schmutz muss zuerst weg"],
          ],
        },
      ],
    },
    {
      id: "toiletten",
      title: "Wie oft müssen Toiletten gereinigt werden?",
      blocks: [
        {
          kind: "text",
          text: [
            "Toiletten im Betrieb müssen täglich gereinigt werden, wenn sie täglich genutzt werden. So erklärt es der Fachverlag Haufe zur Technischen Regel ASR A4.1.",
            "Kommt die Firma nicht jeden Tag, klären Sie die übrigen Tage. Schreiben Sie auf, wer dann die Toiletten reinigt.",
            "Die Tabelle oben zählt die Toiletten nur an den Reinigungstagen mit.",
          ],
        },
      ],
    },
    {
      id: "zu-billig",
      title: "Wann ist ein Angebot zu billig?",
      blocks: [
        {
          kind: "text",
          text: [
            "Ein Angebot für die Büroreinigung kann zu billig sein, wenn der Stundensatz nur wenig über dem Mindestlohn liegt. Der Bundesinnungsverband des Gebäudereiniger-Handwerks nennt eine Schwelle der Finanzkontrolle Schwarzarbeit beim Zoll: mindestens 70 Prozent Aufschlag auf den Mindestlohn der Branche.",
            "Für 2026 nennt der Verband 15,00 Euro Mindestlohn für die regelmäßige Reinigung. Mit 70 Prozent Aufschlag sind das 25,50 Euro netto je Stunde. Für 2027 gab es bis Dezember 2026 keine Einigung auf einen neuen Tarif. Die 25,50 Euro sind deshalb nur ein Anhaltspunkt.",
          ],
        },
        {
          kind: "schritte",
          items: [
            { title: "Stunden erfragen", text: "Wie viele Stunden im Monat sind eingeplant?" },
            { title: "Preis teilen", text: "Teilen Sie den Nettopreis im Monat durch diese Stunden. 200 Euro bei 10 Stunden sind 20 Euro je Stunde." },
            { title: "Nachfragen", text: "Liegt das Ergebnis unter der Schwelle, lassen Sie sich die Rechnung erklären. Ein niedriger Wert ist ein Hinweis und kein Beweis." },
          ],
        },
        {
          kind: "text",
          text: "Mehr dazu steht im Ratgeber [Reinigungsangebote vergleichen](/wissen/reinigungsangebote-vergleichen).",
        },
      ],
    },
    {
      id: "anfrage",
      title: "Diese Angaben helfen für ein Angebot",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Für ein Angebot zur Büroreinigung reichen am Anfang diese Angaben. Sie dürfen schätzen:",
        },
        {
          kind: "liste",
          items: [
            "Ort und ungefähre Fläche",
            "Zahl der Arbeitsplätze",
            "Zahl der Toiletten und Küchen",
            "Gewünschte Tage und Uhrzeiten",
            "Was dazukommt, zum Beispiel Fenster",
          ],
        },
        {
          kind: "text",
          text: "Saubermatik Reinigungsservice sieht sich die Räume an. Danach bekommen Sie ein schriftliches Angebot. Beides ist kostenlos und unverbindlich. Wir arbeiten im Zollernalbkreis, in Rottweil und Umgebung.",
        },
      ],
    },
    {
      id: "quellen",
      title: "Woher wir das wissen",
      blocks: [
        {
          kind: "quellen",
          stand: "Januar 2027",
          items: [
            {
              href: "https://www.gggr.de/dateien/pdfs/merkblaetter/RAL_Merkblaetter_Leistungszahlen_2020.pdf",
              title: "RAL-Gütegemeinschaft Gebäudereinigung: Merkblatt Leistungszahlen, Ausgabe Mai 2011, Copyright 2020 (PDF)",
            },
            {
              href: "https://www.cleancalc.de/preise-reinigung.html",
              title: "CleanCalc: Preise für Reinigung, Stand August 2026",
            },
            {
              href: "https://www.die-gebaeudedienstleister.de/wp-content/uploads/2026/05/BIV_Vergabe-Empfehlungen_priv-Auftraggeber_Mai26.pdf",
              title: "Bundesinnungsverband des Gebäudereiniger-Handwerks: Empfehlungen für private Auftraggeber, Mai 2026 (PDF)",
            },
            {
              href: "https://www.die-gebaeudedienstleister.de/pressemitteilungen/vierte-tarifrunde-im-gebaeudereiniger-handwerk-kein-tarifabschluss/",
              title: "Bundesinnungsverband des Gebäudereiniger-Handwerks: Kein Tarifabschluss, 8. Dezember 2026",
            },
            {
              href: "https://www.haufe.de/arbeitsschutz/arbeitsschutz-office-professional/toilettenraeume-4-reinigung_idesk_PI13633_HI5487229.html",
              title: "Haufe: Reinigung von Toilettenräumen nach ASR A4.1",
            },
            { href: "https://www.gesetze-im-internet.de/ustg_1980/__12.html", title: "§ 12 Umsatzsteuergesetz" },
          ],
          zusatz: "Das ist eine Übersicht und keine Rechts- oder Steuerberatung.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Warum steht hier kein Preis je Quadratmeter?",
      answer:
        "Ein Quadratmeter Toilette braucht mehr Zeit als ein Quadratmeter Flur. Zwei Büros mit gleicher Fläche können deshalb verschieden viel kosten.",
    },
    {
      question: "Ist die Büroreinigung auf dem Land günstiger?",
      answer:
        "Laut CleanCalc ja. In Großstädten wie München liegen die Preise demnach 15 bis 30 Prozent über dem Durchschnitt in Deutschland. Auf dem Land kommt dafür oft mehr Anfahrt dazu. Zahlen nur für den Zollernalbkreis haben wir nicht gefunden.",
    },
    {
      question: "Ist ein fester Monatspreis besser als eine Abrechnung nach Stunden?",
      answer:
        "Mit einem festen Monatspreis wissen Sie vorher, was Sie zahlen. Nach Stunden abzurechnen passt besser, wenn sich die Arbeit oft ändert. In beiden Fällen brauchen Sie eine Liste der Arbeiten.",
    },
  ],
  related: {
    title: "Weiterlesen",
    items: [
      { href: "/wissen/reinigungsangebote-vergleichen", title: "Ratgeber: Angebote vergleichen", line: "Liste der Arbeiten, Zeit und Preis richtig lesen." },
      { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Plan, Ablauf und Umfang bei uns." },
      { href: "/zielgruppen/buero-gewerbe", title: "Für Büro und Gewerbe", line: "Worauf es in Büros, Kanzleien und Läden ankommt." },
    ],
  },
  cta: {
    title: "Wie groß ist Ihr Büro?",
    text: "Schreiben Sie uns die ungefähre Fläche und wie oft wir kommen sollen. Besichtigung und Angebot sind kostenlos und unverbindlich.",
    photo: "glasfassade",
  },
  updatedAt: "2027-01-01",
};
