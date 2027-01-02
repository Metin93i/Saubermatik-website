import type { GuideContent } from "@/content/types";

export const angeboteVergleichen: GuideContent = {
  slug: "reinigungsangebote-vergleichen",
  path: "/wissen/reinigungsangebote-vergleichen",
  line: "Leistungsverzeichnis, Zeit und Preis richtig lesen.",
  meta: {
    title: "Reinigungsangebote richtig vergleichen",
    description:
      "So vergleichen Sie Angebote für Gebäudereinigung: gleiche Raumliste, eingeplante Zeit und klarer Umfang. Mit Muster fürs Treppenhaus.",
  },
  crumb: "Angebote vergleichen",
  h1: "Reinigungsangebote vergleichen: Darauf kommt es an",
  lead:
    "Zwei Angebote lassen sich nur vergleichen, wenn beide dieselbe Arbeit meinen. Geben Sie deshalb jeder Firma die gleiche Liste mit Räumen, Flächen und Häufigkeit. Sehen Sie dann nicht nur auf den Preis, sondern auch auf die eingeplante Zeit. Ist sie sehr knapp, fragen Sie nach.",
  bild: { modell: "etage" },
  sections: [
    {
      id: "schritte",
      title: "In fünf Schritten zum fairen Vergleich",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Räume auflisten", text: "Raum, Stockwerk, Nutzung, Quadratmeter und Boden. Eine einfache Tabelle reicht." },
            { title: "Häufigkeit festlegen", text: "Was muss jeden Tag sein, was jede Woche, was einmal im Jahr?" },
            { title: "Räume zeigen", text: "Jede Firma sollte die Räume kennen, bevor sie rechnet. Das geht vor Ort oder mit Fotos und Maßen." },
            { title: "Gleiche Liste an alle", text: "Nur dann meinen alle Preise dieselbe Arbeit." },
            { title: "Umfang und Zeit prüfen", text: "Vergleichen Sie erst, was enthalten ist. Danach die Zeit. Zuletzt den Preis." },
          ],
        },
      ],
    },
    {
      id: "leistungsverzeichnis",
      title: "Was in einem guten Angebot steht",
      blocks: [
        {
          kind: "text",
          text: "Die Liste der Arbeiten heißt in der Branche Leistungsverzeichnis. Darauf kommt es an:",
        },
        {
          kind: "angaben",
          items: [
            { term: "Räume", text: "Alle Räume mit Fläche und Boden." },
            { term: "Arbeiten", text: "Was wird in jedem Raum gemacht?" },
            { term: "Häufigkeit", text: "Wie oft in der Woche, im Monat oder im Jahr?" },
            { term: "Extras", text: "Fenster, Grundreinigung und Arbeiten auf Bestellung stehen getrennt." },
            { term: "Verbrauch", text: "Seife, Papier und Handtücher werden am besten nach Verbrauch berechnet." },
            { term: "Meldeweg", text: "Wie melden Sie, wenn etwas nicht passt?" },
            { term: "Vertrag", text: "Beginn, Laufzeit, Kündigung und Regelung für die Vertretung." },
          ],
        },
      ],
    },
    {
      id: "muster",
      title: "Muster: Leistungsverzeichnis für ein Treppenhaus",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "So kann eine Liste für ein Wohnhaus aussehen. Übernehmen Sie, was passt, und ändern Sie den Rest. Geben Sie dann allen Firmen dieselbe Fassung.",
        },
        {
          kind: "tabelle",
          caption: "Muster für ein Leistungsverzeichnis im Treppenhaus eines Wohnhauses",
          head: ["Bereich", "Arbeit", "Häufigkeit"],
          rows: [
            ["Eingang", "Boden wischen, Matte saugen, Türgriffe abwischen, Glas der Tür reinigen", "Jede Woche"],
            ["Stufen und Podeste", "Kehren oder saugen, dann feucht wischen", "Jede Woche"],
            ["Handläufe und Geländer", "Feucht abwischen", "Jede Woche"],
            ["Aufzug", "Boden wischen, Tasten und Spiegel reinigen", "Jede Woche"],
            ["Briefkästen, Klingeln, Lichtschalter", "Abwischen", "Einmal im Monat"],
            ["Kellergang und Nebenräume", "Kehren, Spinnweben entfernen", "Einmal im Monat"],
            ["Fenster im Treppenhaus", "Glas und Rahmen reinigen", "Zweimal im Jahr"],
          ],
        },
        {
          kind: "text",
          text: "Schreiben Sie dazu: Adresse, Zahl der Etagen und Wohnungen, Boden und ungefähre Fläche. Und ob es im Haus Wasser und Strom gibt.",
        },
      ],
    },
    {
      id: "zeit",
      title: "Rechnen Sie die\u00a0Zeit nach",
      blocks: [
        {
          kind: "text",
          text: "Der Leistungswert sagt, wie viele Quadratmeter in einer Stunde gereinigt werden. Fläche geteilt durch Leistungswert ergibt die Zeit. Diese Richtwerte helfen:",
        },
        {
          kind: "tabelle",
          caption: "Richtwerte der RAL-Gütegemeinschaft, Ausgabe Mai 2011",
          head: ["Raum", "Fläche in einer Stunde"],
          rows: [
            ["Büro", "160 bis 230 Quadratmeter"],
            ["Toiletten und Waschräume", "60 bis 120 Quadratmeter"],
            ["Treppenhaus", "130 bis 200 Quadratmeter"],
          ],
        },
        {
          kind: "text",
          text: [
            "Der Bayerische Kommunale Prüfungsverband rechnet seit 2023 in Verwaltungsgebäuden mit 200 Quadratmetern im Büro und 165 im Treppenhaus. Das liegt im gleichen Bereich.",
            "Ein Beispiel der RAL-Gütegemeinschaft: Ein Sanitärraum hat 27 Quadratmeter. Bei 65 Quadratmetern je Stunde bleiben rund 25 Minuten. Bei 140 Quadratmetern je Stunde sind es nur noch knapp 12 Minuten.",
            "Die Werte sind eine Orientierung und keine Vorschrift. Der Bundesinnungsverband der Branche nennt bewusst keine. Möbel, Schmutz und Häufigkeit verändern die Zeit stark. Fragen Sie nach, wenn ein Angebot weit von den anderen abweicht.",
          ],
        },
      ],
    },
    {
      id: "warnzeichen",
      title: "Woran Sie ein schwaches Angebot erkennen",
      blocks: [
        {
          kind: "liste",
          items: [
            "Niemand hat nach Fotos, Maßen oder einem Blick in die Räume gefragt.",
            "Es gibt einen Monatspreis, aber keine Liste der Arbeiten.",
            "Die eingeplante Zeit passt nicht zur Fläche.",
            "Was extra kostet, steht nicht dabei.",
            "Auf Ihre Fragen bekommen Sie keine klare Antwort.",
          ],
        },
      ],
    },
    {
      id: "preis",
      title: "Ist das günstigste Angebot das beste?",
      blocks: [
        {
          kind: "text",
          text: "Nicht unbedingt. Der Bundesinnungsverband des Gebäudereiniger-Handwerks empfiehlt, Preis und Qualität gleich wichtig zu nehmen. Bei der Qualität helfen einfache Fragen: Wer prüft die Arbeit? Wie melde ich Mängel? Wer kommt, wenn jemand krank ist?",
        },
      ],
    },
    {
      id: "bei-uns",
      title: "So bekommen Sie ein Angebot von uns",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Sie schicken Saubermatik Reinigungsservice Ihre Raumliste und ein paar Fotos. Danach bekommen Sie ein schriftliches Angebot. Darin steht, was wir tun, wie oft und was es kostet. Es ist kostenlos und unverbindlich.",
        },
        {
          kind: "links",
          items: [
            { href: "/qualitaetsmanagement", title: "So arbeiten wir", line: "Plan, Kontrolle und klare Meldewege." },
            { href: "/leistungen", title: "Alle Leistungen", line: "Innen, außen und rund ums Haus." },
          ],
        },
      ],
    },
    {
      id: "quellen",
      title: "Woher wir das wissen",
      blocks: [
        {
          kind: "quellen",
          stand: "Dezember 2026",
          items: [
            {
              href: "https://www.gggr.de/dateien/pdfs/merkblaetter/RAL_Merkblaetter_Leistungszahlen_2020.pdf",
              title: "RAL-Gütegemeinschaft Gebäudereinigung: Merkblatt Leistungszahlen, Ausgabe Mai 2011, Copyright 2020 (PDF)",
            },
            {
              href: "https://www.gggr.de/dateien/pdfs/vergabehandbuch/03_verwaltungs_und_buerogebaeudereinigung.pdf",
              title: "RAL-Gütegemeinschaft Gebäudereinigung: Vergabehandbuch, Büroreinigung (PDF)",
            },
            {
              href: "https://www.die-gebaeudedienstleister.de/wp-content/uploads/2026/05/BIV_Vergabe-Empfehlungen_oeffentlVergabe_Mai26.pdf",
              title: "Bundesinnungsverband des Gebäudereiniger-Handwerks: Empfehlungen zur Vergabe, 2026 (PDF)",
            },
            {
              href: "https://www.die-gebaeudedienstleister.de/wp-content/uploads/2024/05/Broschuere_Leistungskennziffern.pdf",
              title: "Bundesinnungsverband des Gebäudereiniger-Handwerks: Leistungskennziffern (PDF)",
            },
            {
              href: "https://www.bkpv.de/fileadmin/redaktion/Geschaeftsberichte/2023/Goetz_Heller__Innenreinigung_von_Schulen__Verwaltungsgebaeuden_und_Kinderta-gesstaetten_-_Anpassung_der_Leistungsmasse_und_Empfehlungen_zur_wirtschaftlichen_Gebaeudereinigung.pdf",
              title: "Bayerischer Kommunaler Prüfungsverband: Leistungsmaße, 2023 (PDF)",
            },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Was ist ein Leistungsverzeichnis?",
      answer: "Eine Liste, die für jeden Raum sagt, was gereinigt wird und wie oft. Sie ist die Grundlage für Angebot, Alltag und Kontrolle.",
    },
    {
      question: "Warum liegen die Preise so weit auseinander?",
      answer:
        "Meist ist nicht dieselbe Arbeit gemeint. Einmal sind Fenster, Material und Vertretung enthalten, einmal nicht. Oft ist auch die eingeplante Zeit sehr verschieden.",
    },
    {
      question: "Wie viele Angebote sollte ich einholen?",
      answer: "Für kleinere Objekte reichen meist zwei bis drei. Wichtiger als die Zahl ist, dass alle dieselbe Raumliste bekommen und die Räume kennen, vor Ort oder durch Fotos.",
    },
    {
      question: "Wie prüft man später die Qualität?",
      answer:
        "Am besten gemeinsam und anhand der vereinbarten Liste. Legen Sie schon vor dem Start fest, wie sauber jeder Raum sein soll. Die Norm DIN EN 13549 gibt Empfehlungen, wie man das Ergebnis misst.",
    },
  ],
  related: {
    title: "Weiterlesen",
    items: [
      { href: "/wissen/kosten-treppenhausreinigung", title: "Ratgeber: Kosten der Treppenhausreinigung", line: "Was den Preis bestimmt und wer zahlt." },
      { href: "/wissen/unterhaltsreinigung-oder-grundreinigung", title: "Ratgeber: Unterhalts- oder Grundreinigung", line: "Der Unterschied und wann Sie was brauchen." },
      { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Unsere Leistung im Überblick." },
    ],
  },
  cta: { title: "Dürfen wir Ihnen ein Angebot machen?", text: "Schicken Sie uns Ihre Raumliste. Wir schreiben genau auf, was enthalten ist. Das Angebot ist kostenlos und unverbindlich." },
  updatedAt: "2027-01-02",
};
