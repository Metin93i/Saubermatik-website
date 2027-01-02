import type { ServiceContent } from "@/content/types";

export const grund: ServiceContent = {
  slug: "grundreinigung",
  path: "/leistungen/grundreinigung",
  serviceType: "Grundreinigung und Bauendreinigung",
  wo: "Wo übernehmen wir die Grundreinigung?",
  meta: {
    title: "Grund- und Bauendreinigung im Zollernalbkreis",
    description:
      "Grundreinigung und Bauendreinigung nach Umbau, Auszug oder vor dem Einzug: Baustaub, alte Pflegefilme, fester Schmutz. Angebot kostenlos.",
  },
  crumb: "Grundreinigung",
  h1: "Grundreinigung und Bauendreinigung",
  lead:
    "Saubermatik Reinigungsservice übernimmt Grundreinigung und Bauendreinigung im Zollernalbkreis, in Rottweil und Umgebung. Wir entfernen Baustaub, alte Pflegefilme und festsitzenden Schmutz. Das lohnt sich nach dem Umbau, vor dem Einzug oder nach dem Auszug.",
  bild: { modell: "grund" },
  facts: [
    { term: "Wann", text: "Nach Umbau, vor Einzug, nach Auszug" },
    { term: "Böden", text: "Zum Beispiel Linoleum, PVC, Stein und Fliesen" },
    { term: "Ergebnis", text: "Vorher festgelegt, zum Beispiel bezugsfertig" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung, größere Aufträge auch weiter weg" },
  ],
  sections: [
    {
      id: "wann",
      title: "Wann ist eine Grundreinigung sinnvoll?",
      blocks: [
        {
          kind: "tabelle",
          caption: "Anlässe für eine Grundreinigung",
          head: ["Anlass", "Worum es geht"],
          rows: [
            ["Nach Bau oder Umbau", "Baustaub, Kleberreste, Farbspritzer, Etiketten und Schutzfolien entfernen"],
            ["Vor dem Einzug", "Böden, Sanitärräume, Küche und Glas so reinigen, dass Sie einräumen können"],
            ["Nach dem Auszug", "Räume für die Übergabe vorbereiten"],
            ["Vor der regelmäßigen Reinigung", "Alten Schmutz lösen, damit die laufende Reinigung greift"],
            ["Wenn der Boden stumpf bleibt", "Alten Pflegefilm entfernen und den Boden neu einpflegen"],
          ],
        },
      ],
    },
    {
      id: "vorher-nachher",
      title: "Vorher und nachher",
      layout: "breit",
      blocks: [{ kind: "vergleich" }],
    },
    {
      id: "ablauf",
      title: "So läuft eine Grundreinigung ab",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Anfragen", text: "Sie schicken Fotos. Wir klären Boden, Zustand und Termin. Sie sagen uns, wie das Ergebnis aussehen soll." },
            { title: "Testen", text: "Bei empfindlichen Böden probieren wir das Mittel zuerst an einer kleinen Stelle." },
            { title: "Reinigen", text: "Wir lösen den Schmutz, nehmen ihn auf und spülen nach." },
            { title: "Einpflegen", text: "Wo der Boden es braucht, tragen wir eine neue Pflegeschicht auf. Sie muss trocknen." },
            { title: "Übergeben", text: "Wir gehen gemeinsam durch die Räume. Was fehlt, holen wir nach." },
          ],
        },
      ],
    },
    {
      id: "vergleich",
      title: "Grundreinigung oder Unterhaltsreinigung?",
      blocks: [
        {
          kind: "tabelle",
          caption: "Grundreinigung und Unterhaltsreinigung im Vergleich",
          head: ["", "Grundreinigung", "Unterhaltsreinigung"],
          rows: [
            ["Ziel", "Den Zustand wiederherstellen", "Den Zustand halten"],
            ["Wie oft", "Bei Bedarf oder nach einem Anlass", "Regelmäßig nach Plan"],
            ["Räume", "Möglichst leer", "Eingerichtet, im laufenden Betrieb"],
            ["Aufwand", "Hoch, dafür selten", "Gering, dafür oft"],
          ],
        },
        {
          kind: "text",
          text: "Meist braucht man beides: erst die Grundreinigung, dann die [Unterhaltsreinigung](/leistungen/unterhaltsreinigung). Der [Ratgeber](/wissen/unterhaltsreinigung-oder-grundreinigung) erklärt den Unterschied genauer.",
        },
      ],
    },
    {
      id: "vorbereiten",
      title: "Was sollten Sie vorbereiten?",
      blocks: [
        {
          kind: "liste",
          items: [
            "Räume so weit wie möglich leer räumen. Wer die Möbel bewegt, legen wir im Angebot fest.",
            "Strom und Wasser müssen verfügbar sein.",
            "Zugang und Schlüssel klären.",
            "Nach der Reinigung Zeit zum Trocknen einplanen. Wie lange, sagen wir Ihnen vorher.",
            "Handwerker sollten fertig sein. Sonst kommt neuer Staub dazu.",
          ],
        },
      ],
    },
    {
      id: "kosten",
      title: "Was kostet eine Grundreinigung?",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Der Preis einer Grundreinigung hängt vor allem vom Zustand der Räume, vom Boden und von der Fläche ab. Deshalb brauchen wir vorher Fotos und die ungefähre Fläche.",
        },
        {
          kind: "tabelle",
          caption: "Was den Preis der Grundreinigung bestimmt",
          head: ["Punkt", "Warum er zählt"],
          rows: [
            ["Fläche und Räume", "Viele Ecken und kleine Räume brauchen mehr Handarbeit."],
            ["Bodenbelag", "Manche Böden brauchen mehrere Durchgänge und eine neue Pflegeschicht."],
            ["Verschmutzung", "Kleber, Farbe und Zementreste kosten mehr Zeit als Staub."],
            ["Möbel", "Leere Räume gehen schneller."],
            ["Termin", "Ein enger Termin vor dem Einzug braucht mehr Planung."],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Was ist der Unterschied zwischen Baugrobreinigung und Baufeinreinigung?",
      answer:
        "Bei der Grobreinigung werden Schutt, Verpackungen und grober Schmutz entfernt. Bei der Feinreinigung werden Glas, Böden, Sanitärräume und Oberflächen so gereinigt, dass die Räume genutzt werden können.",
    },
    {
      question: "Wer zahlt die Bauendreinigung?",
      answer:
        "Das regelt der Bauvertrag. Klären Sie vor der Übergabe, ob die Feinreinigung enthalten ist. Sonst beauftragen Sie sie getrennt. Mehr dazu steht im Ratgeber [Bauendreinigung](/wissen/bauendreinigung).",
    },
    {
      question: "Muss ich beim Auszug die Fenster putzen?",
      answer:
        "In der Regel nicht, wenn nur „besenrein“ vereinbart ist. Dann geht es um groben Schmutz und zum Beispiel Spinnweben. Steht im Mietvertrag mehr, kommt es auf den Wortlaut an. Auf Wunsch reinigen wir die Wohnung vor der Übergabe, auch mit Fenstern.",
    },
    {
      question: "Wie lange dauert eine Grundreinigung?",
      answer: "Das hängt von Fläche, Boden und Zustand ab. Den Zeitbedarf nennen wir im Angebot, mit der Zeit zum Trocknen.",
    },
    {
      question: "Können Sie danach regelmäßig weiterreinigen?",
      answer: "Ja. Nach der Grundreinigung übernehmen wir gern die [Unterhaltsreinigung](/leistungen/unterhaltsreinigung) nach einem festen Plan.",
    },
    {
      question: "Reinigen Sie auch Wohnungen vor der Übergabe?",
      answer: "Ja, zum Beispiel für Hausverwaltungen und Vermieter. Müssen die Räume erst leer werden, übernehmen wir auch die [Entrümpelung](/leistungen/entruempelung).",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Damit es nach der Grundreinigung sauber bleibt." },
      { href: "/leistungen/fenster-glasreinigung", title: "Fenster- und Glasreinigung", line: "Baustaub sitzt auch auf Glas und Rahmen." },
      { href: "/leistungen/entruempelung", title: "Entrümpelung", line: "Wenn die Räume erst leer werden müssen." },
    ],
  },
  cta: { title: "Bis wann müssen die Räume fertig sein?", text: "Nennen Sie uns den Termin. Das Angebot ist kostenlos und unverbindlich.", photo: "glasfassade" },
  updatedAt: "2027-01-02",
};
