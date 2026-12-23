import type { ServiceContent } from "@/content/types";

export const unterhalt: ServiceContent = {
  slug: "unterhaltsreinigung",
  path: "/leistungen/unterhaltsreinigung",
  serviceType: "Unterhaltsreinigung",
  meta: {
    title: "Unterhaltsreinigung im Zollernalbkreis",
    description:
      "Unterhaltsreinigung für Büro, Praxis und Gewerbe: fester Plan, vier Tuchfarben für vier Bereiche und ein Ansprechpartner. Besichtigung und Angebot kostenlos.",
  },
  crumb: "Unterhaltsreinigung",
  h1: "Unterhaltsreinigung",
  lead:
    "Unterhaltsreinigung heißt: Wir reinigen Ihre Räume regelmäßig nach einem festen Plan. Im Plan steht, was wir reinigen und wie oft. Dazu gehören Böden, Sanitärräume, Küchen, Arbeitsplätze und Eingänge. Wir kommen in Randzeiten, damit Ihr Betrieb ungestört läuft. Das machen wir für Büros, Praxen und Gewerbe im Zollernalbkreis und in der Nachbarschaft.",
  bild: { scene: "objekt-unterhalt" },
  facts: [
    { term: "Zeiten", text: "Früh morgens oder nach Feierabend" },
    { term: "Grundlage", text: "Ein schriftlicher Plan für Ihre Räume" },
    { term: "Hygiene", text: "Vier Tuchfarben für vier Bereiche" },
    { term: "Ansprechpartner", text: "Der Inhaber persönlich" },
  ],
  sections: [
    {
      id: "leistungen",
      title: "Was gehört zur Unterhaltsreinigung?",
      blocks: [
        {
          kind: "text",
          text: "Das bestimmen Sie mit. Ein typischer Plan für ein Büro sieht so aus:",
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
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Rundgang", text: "Wir gehen mit Ihnen durch die Räume und notieren Flächen, Böden und Wünsche. Das ist kostenlos." },
            { title: "Plan und Angebot", text: "Sie bekommen ein Angebot mit Plan. Darin steht, was wir wann reinigen." },
            { title: "Start", text: "Schlüssel, Zugang und Zeiten klären wir vorher. Vertretung und Kapazität regeln wir vor Leistungsbeginn schriftlich." },
            { title: "Kontrolle", text: "Wir prüfen die Arbeit anhand des Plans, in Anlehnung an DIN EN 13549. Auf Wunsch bekommen Sie ein Protokoll als PDF." },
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
          text: "Wir stimmen die Mittel auf Ihre Böden und Flächen ab. Reinigungs- und Desinfektionsmittel setzen wir nach anerkannten Standards ein. Wo eine Desinfektion nötig ist, legen wir Flächen und Mittel vorher mit Ihnen fest.",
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
      blocks: [
        {
          kind: "text",
          text: "Das hängt von Ihren Räumen ab. Zwei Büros mit gleicher Fläche können sehr unterschiedlich viel Arbeit machen.",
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
        "Direkt beim Inhaber, per Telefon oder WhatsApp. Auf Wunsch hängt im Objekt ein QR-Code. Wer ihn scannt, schickt uns eine Meldung, ohne App und ohne Anmeldung. Das gehört zu unserem [Kundenportal SecureOps](/secureops).",
    },
    {
      question: "Was ist, wenn jemand krank wird oder Urlaub hat?",
      answer: "Vertretung und Kapazität regeln wir vor Leistungsbeginn schriftlich.",
    },
    {
      question: "Wer stellt Putzmittel, Geräte, Seife und Papier?",
      answer: "Das klären wir bei der Besichtigung. Im Angebot steht, was enthalten ist und was nach Verbrauch abgerechnet wird.",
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
  cta: { title: "Wie oft sollen wir kommen?", text: "Wir sehen uns die Räume an und schlagen einen Plan vor. Kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
