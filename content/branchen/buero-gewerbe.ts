import type { AudienceContent } from "@/content/types";

export const buero: AudienceContent = {
  slug: "buero-gewerbe",
  path: "/zielgruppen/buero-gewerbe",
  serviceType: "Büroreinigung und Gewerbereinigung",
  wo: "Wo reinigen wir Büros?",
  meta: {
    title: "Büroreinigung im Zollernalbkreis",
    description:
      "Büroreinigung und Gewerbereinigung in Randzeiten: fester Plan, direkte Absprache, Umfang anpassbar. Besichtigung und Angebot kostenlos.",
  },
  crumb: "Büro und Gewerbe",
  h1: "Büroreinigung und Gewerbereinigung",
  lead:
    "Saubermatik Reinigungsservice reinigt Büros, Kanzleien, Läden und Gewerbeflächen im Zollernalbkreis, in Rottweil und Umgebung. Wir kommen in der Regel früh morgens oder nach Feierabend und arbeiten nach einem festen Plan.",
  bild: { modell: "etage" },
  bewertung: true,
  facts: [
    { term: "Zeiten", text: "Früh morgens oder nach Feierabend" },
    { term: "Umfang", text: "Fester Plan, bei Bedarf anpassbar" },
    { term: "Größe", text: "Vom Einzelbüro bis zur Gewerbefläche" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung" },
  ],
  fotos: ["fensterfront", "raffstoreEinsatz", "rasenpflege"],
  sections: [
    {
      id: "bereiche",
      title: "Worauf es im Büro ankommt",
      blocks: [
        {
          kind: "tabelle",
          caption: "Bereiche im Büro und worauf wir achten",
          head: ["Bereich", "Darauf achten wir"],
          rows: [
            ["Eingang und Empfang", "Hier entsteht der erste Eindruck. Glastür, Boden und Matte sind immer dabei."],
            ["Arbeitsplätze", "Wir reinigen freie Flächen. Unterlagen bleiben liegen, wie sie sind."],
            ["Besprechungsräume", "Tische, Stühle, Griffspuren und Papierkörbe. Damit der nächste Termin gut beginnt."],
            ["Teeküche", "Spüle, Arbeitsfläche und Griffe. Mit eigenen Tüchern nur für diesen Bereich."],
            ["Sanitärräume", "Hier reinigen wir an jedem Reinigungstag."],
            ["Böden", "Saugen oder wischen, je nach Belag. Laufwege öfter als Ecken."],
          ],
        },
      ],
    },
    {
      id: "turnus",
      title: "Wie oft sollte ein Büro gereinigt werden?",
      blocks: [
        {
          kind: "text",
          text: "Ein Büro sollte je nach Nutzung ein- bis fünfmal pro Woche gereinigt werden. Es kommt darauf an, wie viele Menschen die Räume nutzen. Diese Werte sind eine Orientierung für den Start:",
        },
        {
          kind: "tabelle",
          caption: "Orientierung: Turnus für die Büroreinigung",
          head: ["Nutzung", "Vorschlag"],
          rows: [
            ["Kleines Büro ohne Besucher", "Ein- bis zweimal pro Woche"],
            ["Büro oder Kanzlei mit Besuchern", "Zwei- bis dreimal pro Woche"],
            ["Viele Arbeitsplätze, viel Betrieb", "An jedem Arbeitstag"],
            ["Laden oder Ausstellung", "An jedem Öffnungstag im Eingang, sonst nach Bedarf"],
          ],
        },
        {
          kind: "text",
          text: [
            "Für Toiletten gilt mehr: Werden sie täglich genutzt, müssen sie auch täglich gereinigt werden. So erklärt der Fachverlag Haufe die Arbeitsstättenregel A4.1. Kommen wir nicht jeden Tag, halten wir fest, wer die übrigen Tage übernimmt. Die Quelle steht im [Ratgeber zu den Kosten](/wissen/kosten-bueroreinigung#toiletten).",
            "Merken Sie nach ein paar Wochen, dass weniger reicht oder mehr nötig ist, passen wir den Plan an.",
          ],
        },
      ],
    },
    {
      id: "dazu",
      title: "Was lässt sich dazunehmen?",
      blocks: [
        {
          kind: "links",
          items: [
            { href: "/leistungen/fenster-glasreinigung", title: "Fenster und Glas", line: "Innen und außen, mit festen Terminen über das Jahr." },
            { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstores", line: "Der Sonnenschutz vor dem Fenster, schonend gereinigt." },
            { href: "/leistungen/grundreinigung", title: "Grundreinigung", line: "Vor dem Start oder nach einem Umbau." },
            { href: "/leistungen/gruenanlagenpflege", title: "Grünpflege", line: "Rasen, Hecken und Wege vor dem Gebäude." },
          ],
        },
      ],
    },
    {
      id: "angebot",
      title: "So bekommen Sie schnell ein Angebot",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: "Diese Angaben reichen für das erste Gespräch. Schätzen Sie ruhig:",
        },
        {
          kind: "liste",
          items: ["Ort und ungefähre Fläche", "Zahl der Arbeitsplätze", "Zahl der Sanitärräume und Küchen", "Gewünschte Tage und Zeiten", "Wann es losgehen soll"],
        },
        {
          kind: "text",
          text: "Danach sehen wir uns die Räume an. Das Angebot bekommen Sie schriftlich. Was in ein gutes Angebot gehört, steht im [Ratgeber](/wissen/reinigungsangebote-vergleichen). Wie wir starten und unsere Arbeit prüfen, lesen Sie unter [So arbeiten wir](/qualitaetsmanagement).",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Zu welchen Zeiten wird gereinigt?",
      answer: "In der Regel in Randzeiten, also früh morgens oder nach Feierabend. Die Zeiten legen wir gemeinsam so, dass Ihr Betrieb nicht gestört wird.",
    },
    {
      question: "Können wir den Umfang anpassen?",
      answer: "Ja. Der Reinigungsplan ist nicht in Stein gemeißelt. Turnus und Umfang passen wir an, wenn sich Ihr Bedarf ändert.",
    },
    {
      question: "Was kostet die Büroreinigung?",
      answer:
        "Der Preis hängt von Fläche, Sanitärräumen und Turnus ab. Ein Rechenbeispiel mit Marktwerten steht im [Ratgeber](/wissen/kosten-bueroreinigung). Unseren Preis nennen wir nach einer kostenlosen Besichtigung.",
    },
    {
      question: "Wer stellt Putzmittel, Geräte, Seife und Papier?",
      answer: "Das klären wir bei der Besichtigung. Im Angebot steht, was enthalten ist und was nach Verbrauch abgerechnet wird.",
    },
    {
      question: "Wer bekommt einen Schlüssel zu unserem Büro?",
      answer:
        "Das klären wir vor dem Start mit Ihnen. Wer Schlüssel hat und wer wann Zugang bekommt, halten wir schriftlich fest.",
    },
    {
      question: "Was ist, wenn jemand krank wird oder Urlaub hat?",
      answer: "Vor dem Start halten wir schriftlich fest, wie es bei Urlaub oder Krankheit weitergeht.",
    },
    {
      question: "Gibt es einen Vertrag mit langer Laufzeit?",
      answer: "Laufzeit und Kündigung stehen im Angebot. Sie sollen wegen der Qualität bleiben, nicht wegen der Laufzeit.",
    },
    {
      question: "Bekommen wir einen Nachweis über die Reinigung?",
      answer:
        "Auf Wunsch ja. Wir dokumentieren Einsätze als Protokoll (PDF). Meldungen und ihren Status sehen Sie in unserem [Kundenportal SecureOps](/secureops). Den Umfang vereinbaren wir je Objekt.",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Plan, Tuchfarben, Ablauf und Kosten im Detail." },
      { href: "/wissen/kosten-bueroreinigung", title: "Ratgeber: Was kostet eine Büroreinigung?", line: "Ein Rechenbeispiel mit Marktwerten und Quellen." },
      { href: "/zielgruppen/praxen-gesundheitswesen", title: "Praxisreinigung", line: "Wenn ein Hygieneplan dazukommt." },
    ],
  },
  cta: { title: "Sollen wir uns Ihr Büro ansehen?", photo: "glasfassade" },
  updatedAt: "2027-01-02",
};
