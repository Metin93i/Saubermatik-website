import type { GuideContent } from "@/content/types";

export const kostenTreppenhaus: GuideContent = {
  slug: "kosten-treppenhausreinigung",
  path: "/wissen/kosten-treppenhausreinigung",
  line: "Was den Preis bestimmt, wer zahlt und was die Steuer senkt.",
  meta: {
    title: "Was kostet eine Treppenhausreinigung?",
    description:
      "Was eine Treppenhausreinigung kostet: Durchschnitt des Mieterbunds, Rechenbeispiel für 4, 8 und 12 Wohnungen, Zeit je Reinigung, Umlage und Steuer.",
  },
  crumb: "Kosten der Treppenhausreinigung",
  h1: "Was kostet eine Treppenhausreinigung?",
  lead:
    "Der Preis einer Treppenhausreinigung hängt von der Zeit ab. Nach Richtwerten der RAL-Gütegemeinschaft dauert eine Reinigung bei 60 Quadratmetern Treppenhaus etwa 18 bis 28 Minuten, bei 100 Quadratmetern etwa 30 bis 46 Minuten. Dazu kommen Anfahrt, Fenster und Keller. Mieter zahlten 2024 für Gebäudereinigung im Schnitt 0,21 Euro im Monat je Quadratmeter Wohnfläche.",
  bild: { modell: "treppenhaus" },
  sections: [
    {
      id: "preis",
      title: "Was macht die Reinigung günstiger, was teurer?",
      layout: "breit",
      blocks: [
        {
          kind: "tabelle",
          caption: "Was den Preis der Treppenhausreinigung senkt und was ihn erhöht",
          head: ["Punkt", "Geht schneller", "Braucht mehr Zeit"],
          rows: [
            ["Fläche", "Wenige Etagen, breite Podeste", "Viele Etagen, viele Ecken und Nischen"],
            ["Boden", "Fliesen oder glatter Stein", "Rauer Beton, Holz oder Teppich"],
            ["Umfang", "Stufen, Podeste und Handlauf", "Dazu Fenster, Keller, Waschraum und Aufzug"],
            ["Zustand", "Das Haus wird schon regelmäßig gereinigt", "Alter Schmutz muss zuerst gelöst werden"],
            ["Wasser", "Anschluss im Haus", "Wasser muss mitgebracht werden"],
            ["Weg", "Mehrere Häuser in einer Straße", "Ein einzelnes Haus weit außerhalb"],
          ],
        },
        {
          kind: "text",
          text: "Dazu kommt der Turnus. Wer jede Woche reinigen lässt, zahlt im Monat mehr als bei einer Reinigung alle zwei Wochen. Dafür ist bei jedem Termin weniger Schmutz da.",
        },
      ],
    },
    {
      id: "rechnen",
      title: "So rechnen Sie die\u00a0Zeit selbst nach",
      blocks: [
        {
          kind: "text",
          text: [
            "Fachleute rechnen mit dem Leistungswert. Er sagt, wie viele Quadratmeter man in einer Stunde reinigen kann. Teilen Sie die Fläche durch diesen Wert, dann haben Sie die Zeit.",
            "Die RAL-Gütegemeinschaft Gebäudereinigung nennt für Treppenhäuser 130 bis 200 Quadratmeter in der Stunde. Das ist eine unverbindliche Orientierung. Daraus ergibt sich:",
          ],
        },
        {
          kind: "tabelle",
          caption: "Rechenbeispiel: Zeit je Reinigung nach den Richtwerten der RAL-Gütegemeinschaft",
          head: ["Fläche im Treppenhaus", "Zeit je Reinigung"],
          rows: [
            ["60 Quadratmeter", "Etwa 18 bis 28 Minuten"],
            ["100 Quadratmeter", "Etwa 30 bis 46 Minuten"],
            ["150 Quadratmeter", "Etwa 45 bis 69 Minuten"],
          ],
        },
        {
          kind: "text",
          text: "Anfahrt, Fenster und Keller kommen dazu. Plant ein Angebot viel weniger Zeit ein, fragen Sie nach. Wie das geht, steht im Ratgeber [Reinigungsangebote vergleichen](/wissen/reinigungsangebote-vergleichen).",
        },
      ],
    },
    {
      id: "durchschnitt",
      title: "Was zahlen Mieter im Durchschnitt?",
      blocks: [
        {
          kind: "text",
          text: "Mieter in Deutschland zahlten 2024 für die Gebäudereinigung im Schnitt 0,21 Euro im Monat je Quadratmeter Wohnfläche. Das steht im Betriebskostenspiegel des Deutschen Mieterbunds. Für ein ganzes Haus ergibt das:",
        },
        {
          kind: "tabelle",
          caption: "Rechenbeispiel mit dem Durchschnitt des Mieterbunds: 0,21 Euro im Monat je Quadratmeter Wohnfläche",
          head: ["Haus", "Wohnfläche", "Gebäudereinigung im Monat"],
          rows: [
            ["4 Wohnungen mit je 70 Quadratmetern", "280 Quadratmeter", "Rund 59 Euro"],
            ["8 Wohnungen mit je 70 Quadratmetern", "560 Quadratmeter", "Rund 118 Euro"],
            ["12 Wohnungen mit je 70 Quadratmetern", "840 Quadratmeter", "Rund 176 Euro"],
          ],
        },
        {
          kind: "hinweis",
          text: "Das ist ein Durchschnitt aus vielen Häusern und kein Preis von Saubermatik Reinigungsservice. In kleinen Häusern ist der Betrag je Wohnung oft höher, weil sich Anfahrt und Vorbereitung auf weniger Wohnungen verteilen.",
        },
      ],
    },
    {
      id: "umlage",
      title: "Dürfen Vermieter die Kosten umlegen?",
      blocks: [
        {
          kind: "text",
          text: "Oft ja. Die Reinigung der gemeinsam genutzten Räume steht in der Betriebskostenverordnung. Mieter zahlen aber nur, was im Mietvertrag vereinbart ist. Umlegen darf der Vermieter nur Kosten, die regelmäßig entstehen.",
        },
        {
          kind: "umfang",
          ja: {
            title: "Gehört zur Gebäudereinigung",
            items: ["Zugänge, Flure und Treppen", "Keller, Dachboden und Waschküche", "Die Kabine des Aufzugs"],
          },
          nein: {
            title: "Gehört in der Regel nicht dazu",
            items: ["Reinigung nach Bauarbeiten", "Reinigung wegen eines Umzugs", "Reinigung der Fassade"],
          },
        },
        {
          kind: "text",
          text: "Haben die Mieter bisher selbst geputzt? Dann kann der Vermieter die Kosten einer Firma nicht einfach umlegen. In der Regel müssen die Mieter zustimmen. Mehr dazu steht im Ratgeber [Kehrwoche](/wissen/kehrwoche#firma).",
        },
        {
          kind: "hinweis",
          text: "Ob die Kosten umlagefähig sind, richtet sich nach Mietvertrag und § 2 BetrKV.",
        },
      ],
    },
    {
      id: "steuer",
      title: "Was senkt die Steuer?",
      blocks: [
        {
          kind: "text",
          text: "Wer selbst in der Wohnung lebt, kann einen Teil der Kosten von der Einkommensteuer abziehen. Das Gesetz nennt sie haushaltsnahe Dienstleistungen.",
        },
        {
          kind: "angaben",
          items: [
            { term: "Wie viel", text: "20 Prozent der Arbeitskosten, höchstens 4.000 Euro im Jahr. Fahrt, Maschinen, Reinigungsmittel und Streugut zählen mit, anderes Material nicht." },
            { term: "Voraussetzung", text: "Eine Rechnung und eine Überweisung. Barzahlung wird nicht anerkannt." },
            { term: "Mieter", text: "Auch sie können ihren Anteil angeben. Als Nachweis reicht in der Regel die Nebenkostenabrechnung." },
            { term: "Eigentümer", text: "In einer Eigentümergemeinschaft reicht in der Regel die Jahresabrechnung der Gemeinschaft." },
          ],
        },
        {
          kind: "text",
          text: "Für Vermieter gilt das nicht. Sie setzen die Kosten auf anderem Weg an. Im Zweifel hilft das Steuerbüro.",
        },
      ],
    },
    {
      id: "anfrage",
      title: "Diese Angaben helfen für ein Angebot",
      knopf: true,
      blocks: [
        {
          kind: "liste",
          items: [
            "Adresse, Zahl der Etagen und Zahl der Wohnungen",
            "Gewünschter Turnus, zum Beispiel jede Woche",
            "Boden: Fliesen, Stein, Holz oder etwas anderes",
            "Was dazukommt: Fenster, Keller, Aufzug, Mülltonnen",
            "Gibt es Wasser und Strom im Haus?",
          ],
        },
        {
          kind: "text",
          text: "Unser eigener Preis steht hier nicht, weil jedes Haus anders ist. Schicken Sie Saubermatik Reinigungsservice diese Angaben und ein paar Fotos. Fehlt etwas, fragen wir nach. Danach bekommen Sie ein schriftliches Angebot. Es ist kostenlos und unverbindlich.",
        },
        {
          kind: "links",
          items: [{ href: "/leistungen/treppenhausreinigung", title: "Treppenhausreinigung", line: "Plan, Ablauf und Nachweis bei uns." }],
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
            { href: "https://mieterbund.de/app/uploads/2025/12/20251218-3.pdf", title: "Deutscher Mieterbund: Betriebskostenspiegel für 2024 (PDF)" },
            { href: "https://www.gesetze-im-internet.de/betrkv/__2.html", title: "§ 2 Betriebskostenverordnung" },
            { href: "https://www.gesetze-im-internet.de/bgb/__556.html", title: "§ 556 Bürgerliches Gesetzbuch" },
            { href: "https://www.gesetze-im-internet.de/estg/__35a.html", title: "§ 35a Einkommensteuergesetz" },
            {
              href: "https://lsth.bundesfinanzministerium.de/esth/2025/B-Anhaenge/Anhang-27b/II/anhang-27b-II.html",
              title: "Bundesfinanzministerium: Einkommensteuer-Handbuch 2025, Anhang 27b",
            },
            {
              href: "https://www.bundesfinanzhof.de/de/entscheidung/entscheidungen-online/detail/pdf/STRE202310138?type=1646225765",
              title: "Bundesfinanzhof, 20. April 2023, VI R 24/20 (PDF)",
            },
            {
              href: "https://haufe.de/recht/deutsches-anwalt-office-premium/reinigungskosten_idesk_PI17574_HI639295.html",
              title: "Haufe: Reinigungskosten als Betriebskosten",
            },
            {
              href: "https://www.gggr.de/dateien/pdfs/merkblaetter/RAL_Merkblaetter_Leistungszahlen_2020.pdf",
              title: "RAL-Gütegemeinschaft Gebäudereinigung: Merkblatt Leistungszahlen, Ausgabe Mai 2011, Copyright 2020 (PDF)",
            },
          ],
          zusatz: "Das ist eine Übersicht und keine Rechts- oder Steuerberatung.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Ist die erste Reinigung teurer?",
      answer:
        "Das kann sein. Hat sich viel Schmutz festgesetzt, ist am Anfang eine [Grundreinigung](/leistungen/grundreinigung) sinnvoll. Sie steht dann als eigener Posten im Angebot.",
    },
    {
      question: "Müssen Mieter eine einmalige Grundreinigung bezahlen?",
      answer: "In der Regel nicht. Umlegen darf der Vermieter nur Kosten, die regelmäßig entstehen. Eine einmalige Reinigung nach Bauarbeiten gehört nicht dazu.",
    },
    {
      question: "Lohnt sich ein größerer Abstand zwischen den Reinigungen?",
      answer:
        "Nicht immer. Alle zwei Wochen kostet im Monat weniger, aber es liegt mehr Schmutz an. In Häusern mit viel Betrieb und im Winter ist jede Woche oft die bessere Wahl.",
    },
  ],
  related: {
    title: "Weiterlesen",
    items: [
      { href: "/wissen/reinigungsangebote-vergleichen", title: "Ratgeber: Angebote vergleichen", line: "Worauf Sie außer dem Preis achten sollten." },
      { href: "/wissen/kehrwoche", title: "Ratgeber: Kehrwoche", line: "Wer putzen muss und wann eine Firma übernimmt." },
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Treppenhaus, Hausmeisterservice und Grünpflege von einem Betrieb." },
    ],
  },
  cta: { title: "Wie viele Etagen hat Ihr Haus?", text: "Schreiben Sie uns, wie viele Etagen und Wohnungen es sind und wie oft wir kommen sollen. Das Angebot ist kostenlos und unverbindlich.", photo: false },
  updatedAt: "2027-01-02",
};
