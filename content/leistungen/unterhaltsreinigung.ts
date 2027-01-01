import type { ServiceContent } from "@/content/types";

export const unterhalt: ServiceContent = {
  slug: "unterhaltsreinigung",
  path: "/leistungen/unterhaltsreinigung",
  serviceType: "Unterhaltsreinigung",
  wo: "Wo übernehmen wir die Unterhaltsreinigung?",
  meta: {
    title: "Unterhaltsreinigung im Zollernalbkreis",
    description:
      "Unterhaltsreinigung für Büro, Praxis und Gewerbe: fester Plan, feste Zeiten und vier Tuchfarben für vier Bereiche. Besichtigung und Angebot kostenlos.",
  },
  crumb: "Unterhaltsreinigung",
  h1: "Unterhaltsreinigung",
  lead:
    "Saubermatik Reinigungsservice übernimmt die Unterhaltsreinigung von Büros, Praxen und Gewerberäumen im Zollernalbkreis, in Rottweil und Umgebung. Wir reinigen regelmäßig nach einem festen Plan, in der Regel früh morgens oder nach Feierabend.",
  bild: { scene: "objekt-unterhalt" },
  bewertung: true,
  facts: [
    { term: "Zeiten", text: "Früh morgens oder nach Feierabend" },
    { term: "Grundlage", text: "Ein schriftlicher Plan für Ihre Räume" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung" },
    { term: "Angebot", text: "Kostenlos und unverbindlich" },
  ],
  sections: [
    {
      id: "leistungen",
      title: "Was gehört zur Unterhaltsreinigung?",
      blocks: [
        {
          kind: "text",
          text: "Zur Unterhaltsreinigung im Büro gehören Böden, Sanitärräume, Teeküche, Papierkörbe und freie Flächen. Was bei Ihnen dazukommt, bestimmen Sie mit. Ein typischer Plan sieht so aus:",
        },
        {
          kind: "tabelle",
          caption: "Beispiel für einen Reinigungsplan im Büro",
          head: ["Wie oft", "Was wir tun"],
          rows: [
            ["An jedem Reinigungstag", "Papierkörbe leeren, Eingang mit Glastür und Matte, Sanitärräume und Teeküche reinigen, Laufwege wischen oder saugen"],
            ["Jede Woche", "Schreibtische und freie Flächen abwischen, Griffspuren an Türen und Glas entfernen, alle Böden reinigen"],
            ["Jeden Monat", "Fußleisten, Heizkörper, Fensterbänke und Lampen abstauben, Spinnweben entfernen"],
            ["Bei Bedarf", "[Fenster und Glas](/leistungen/fenster-glasreinigung), [Grundreinigung](/leistungen/grundreinigung) der Böden"],
          ],
        },
        {
          kind: "text",
          text: "Aus dem Beispiel wird Ihr eigener Plan. In der Branche heißt er Leistungsverzeichnis. Was darin stehen sollte, erklärt der [Ratgeber zum Vergleichen von Angeboten](/wissen/reinigungsangebote-vergleichen).",
        },
      ],
    },
    {
      id: "farben",
      title: "Vier Farben, damit nichts verschleppt wird",
      layout: "breit",
      blocks: [
        {
          kind: "text",
          text: "Ein Tuch aus dem WC darf nie in die Küche. Deshalb hat jeder Bereich seine eigene Tuchfarbe. Das ist einfach zu merken und Sie können es jederzeit selbst prüfen.",
        },
        {
          kind: "tuecher",
          items: [
            { farbe: "rot", title: "Rot", text: "WC und Sanitär" },
            { farbe: "gelb", title: "Gelb", text: "Waschbecken" },
            { farbe: "blau", title: "Blau", text: "Möbel und Flächen" },
            { farbe: "gruen", title: "Grün", text: "Teeküche und Pausenraum" },
          ],
        },
      ],
    },
    {
      id: "ablauf",
      title: "Vom ersten Rundgang bis zum Alltag",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir gehen mit Ihnen durch die Räume und notieren Flächen, Böden und Wünsche. Das ist kostenlos. Danach bekommen Sie ein Angebot mit Plan. Schlüssel, Zugang und Zeiten klären wir vor dem Start. Dabei halten wir auch schriftlich fest, wie es bei Urlaub oder Krankheit weitergeht.",
            "Im Alltag prüfen wir die Arbeit anhand des Plans, in Anlehnung an DIN EN 13549. Auf Wunsch bekommen Sie ein Protokoll als PDF. Mehr dazu lesen Sie unter [So arbeiten wir](/qualitaetsmanagement).",
          ],
        },
      ],
    },
    {
      id: "mittel",
      title: "Womit reinigen wir?",
      blocks: [
        {
          kind: "text",
          text: "Wir stimmen die Mittel auf Ihre Böden und Flächen ab. Wo eine Desinfektion nötig ist, legen wir Flächen und Mittel vorher mit Ihnen fest.",
        },
        {
          kind: "text",
          text: "Für Praxen gelten eigene Regeln. Dort ist Ihr Hygieneplan die Grundlage. Mehr dazu steht auf der Seite [Praxisreinigung](/zielgruppen/praxen-gesundheitswesen).",
        },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet die Unterhaltsreinigung?",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Der Preis der Unterhaltsreinigung hängt vor allem davon ab, wie oft wir kommen, wie groß die Fläche ist und wie viele Sanitärräume es gibt. Zwei Büros mit gleicher Fläche können sehr unterschiedlich viel Arbeit machen. Ein Rechenbeispiel mit Marktwerten steht im Ratgeber [Was kostet eine Büroreinigung?](/wissen/kosten-bueroreinigung)",
        },
        {
          kind: "tabelle",
          caption: "Was den Preis der Unterhaltsreinigung bestimmt",
          head: ["Punkt", "Warum er zählt"],
          rows: [
            ["Fläche und Aufteilung", "Ein großer offener Raum geht schneller als viele kleine."],
            ["Turnus", "Wie oft wir kommen, macht den größten Unterschied."],
            ["Sanitärräume und Küchen", "Diese Räume brauchen je Quadratmeter die meiste Zeit."],
            ["Bodenbelag", "Teppich, Holz und Fliesen werden verschieden gereinigt."],
            ["Zeiten", "Feste Zeiten machen die Planung leichter."],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Was ist der Unterschied zur Grundreinigung?",
      answer:
        "Die Unterhaltsreinigung hält Räume laufend sauber. Die Grundreinigung löst festsitzenden Schmutz und alte Pflegefilme. Sie ist nur ab und zu nötig. Den Vergleich finden Sie im [Ratgeber](/wissen/unterhaltsreinigung-oder-grundreinigung).",
    },
    {
      question: "Kann ich den Plan später ändern?",
      answer: "Ja. Turnus und Umfang passen wir an, wenn sich Ihr Bedarf ändert.",
    },
    {
      question: "Wie melde ich, wenn etwas nicht passt?",
      answer:
        "Direkt bei uns, per Telefon oder WhatsApp. Auf Wunsch hängt im Objekt ein QR-Code. Wer ihn scannt, schickt uns eine Meldung, ohne App und ohne Anmeldung. Das gehört zu unserem [Kundenportal SecureOps](/secureops).",
    },
    {
      question: "Was ist, wenn jemand krank wird oder Urlaub hat?",
      answer: "Vor dem Start halten wir schriftlich fest, wie es bei Urlaub oder Krankheit weitergeht.",
    },
    {
      question: "Wer stellt Putzmittel, Geräte, Seife und Papier?",
      answer: "Das klären wir bei der Besichtigung. Im Angebot steht, was enthalten ist und was nach Verbrauch abgerechnet wird.",
    },
    {
      question: "Wie wechseln wir die Reinigungsfirma ohne Lücke?",
      answer:
        "Sehen Sie zuerst in Ihrem Vertrag nach, bis wann Sie kündigen können. Wir sehen uns die Räume schon vorher an. Schlüssel, Zeiten und Meldewege klären wir vor dem Start. Alle Schritte stehen im Ratgeber [Reinigungsfirma wechseln](/wissen/reinigungsfirma-wechseln).",
    },
    {
      question: "Wie lange läuft der Vertrag?",
      answer: "Laufzeit und Kündigung stehen im Angebot. Sie sehen beides, bevor Sie sich entscheiden.",
    },
    {
      question: "Übernehmen Sie auch kleine Büros?",
      answer: "Ja. Wir reinigen kleine Büros genauso wie größere Gewerbeflächen.",
    },
  ],
  related: {
    items: [
      { href: "/zielgruppen/buero-gewerbe", title: "Büroreinigung und Gewerbereinigung", line: "Was im Büro zählt: Randzeiten, Absprachen und ein fester Plan." },
      { href: "/zielgruppen/praxen-gesundheitswesen", title: "Praxisreinigung", line: "Reinigung nach Ihrem Hygieneplan." },
      { href: "/leistungen/grundreinigung", title: "Grundreinigung", line: "Der gründliche Start, bevor die regelmäßige Reinigung beginnt." },
    ],
  },
  cta: { title: "Wie oft sollen wir kommen?", text: "Wir sehen uns die Räume an und schlagen einen Plan vor. Kostenlos und unverbindlich.", photo: "glasfassade" },
  updatedAt: "2027-01-01",
};
