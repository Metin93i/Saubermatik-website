import type { GuideContent } from "@/content/types";

export const kostenTreppenhaus: GuideContent = {
  slug: "kosten-treppenhausreinigung",
  path: "/wissen/kosten-treppenhausreinigung",
  line: "Was den Preis bestimmt, wer zahlt und was die Steuer senkt.",
  meta: {
    title: "Was kostet eine Treppenhausreinigung?",
    description:
      "Wovon der Preis der Treppenhausreinigung abhängt, wie Sie die Zeit nachrechnen, was Mieter zahlen und welche Kosten Sie von der Steuer absetzen können.",
  },
  crumb: "Kosten der Treppenhausreinigung",
  h1: "Was kostet eine Treppenhausreinigung?",
  lead:
    "Der Preis hängt von der Zeit ab. Nach Richtwerten der RAL-Gütegemeinschaft dauert eine Reinigung bei 60 Quadratmetern Treppenhaus etwa 18 bis 28 Minuten, bei 100 Quadratmetern etwa 30 bis 46 Minuten. Dazu kommen Anfahrt, Fenster und Keller. Einen festen Preis nennt Saubermatik nach einer kostenlosen Besichtigung.",
  bild: { scene: "objekt-treppenhaus" },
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
          text: "Auf dieser Seite steht kein Preis, weil jedes Haus anders ist. Saubermatik sieht es sich an und macht dann ein schriftliches Angebot. Beides ist kostenlos und unverbindlich.",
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
          stand: "Dezember 2026",
          items: [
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
              title: "RAL-Gütegemeinschaft Gebäudereinigung: Leistungszahlen, 2020 (PDF)",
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
      { href: "/wissen/raeum-und-streupflicht", title: "Ratgeber: Räum- und Streupflicht", line: "Zeiten und Regeln in den Städten der Region." },
      { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Treppenhaus, Außenanlagen und Winterdienst von einem Betrieb." },
    ],
  },
  cta: { title: "Wie viele Etagen hat Ihr Haus?", text: "Schreiben Sie uns, wie viele Etagen und Wohnungen es sind und wie oft wir kommen sollen. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
