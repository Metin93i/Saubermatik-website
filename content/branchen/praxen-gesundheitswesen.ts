import type { AudienceContent } from "@/content/types";

export const praxen: AudienceContent = {
  slug: "praxen-gesundheitswesen",
  path: "/zielgruppen/praxen-gesundheitswesen",
  serviceType: "Praxisreinigung",
  wo: "Wo reinigen wir Praxen?",
  meta: {
    title: "Praxisreinigung im Zollernalbkreis und in Tübingen",
    absoluteTitle: true,
    description:
      "Praxisreinigung nach Ihrem Hygieneplan: Wartezimmer, Behandlungsräume und Sanitär, in der Regel außerhalb der Sprechzeiten. Besichtigung und Angebot kostenlos.",
  },
  crumb: "Praxen und Gesundheitswesen",
  h1: "Praxisreinigung",
  lead:
    "Saubermatik reinigt Praxen nach einem Plan, der zu Ihrem Hygieneplan passt. In der Regel kommen wir außerhalb der Sprechzeiten. Welche Flächen desinfiziert werden und womit, legen wir vorher gemeinsam fest.",
  bild: { scene: "objekt-praxis" },
  facts: [
    { term: "Grundlage", text: "Ihr Hygieneplan" },
    { term: "Zeiten", text: "In der Regel außerhalb der Sprechzeiten" },
    { term: "Nachweis", text: "Auf Wunsch Protokoll als PDF" },
    { term: "Gebiet", text: "Zollernalbkreis, Tübingen und Nachbarschaft" },
  ],
  sections: [
    {
      id: "bereiche",
      title: "Jeder Raum braucht seine eigene Sorgfalt",
      blocks: [
        {
          kind: "tabelle",
          caption: "Bereiche in der Praxis und wie wir vorgehen",
          head: ["Bereich", "Darauf kommt es an"],
          rows: [
            ["Empfang und Wartezimmer", "Boden, Stühle, Türgriffe und Glas. Hier sitzen viele Menschen auf engem Raum."],
            ["Behandlungsräume", "Boden, Waschbecken und freie Flächen nach Plan. Geräte und Instrumente bleiben bei Ihnen."],
            ["Kontaktflächen", "Griffe, Schalter und Handläufe. Reinigen oder desinfizieren, wie es Ihr Hygieneplan vorsieht."],
            ["Sanitärräume", "Eigene Tücher nur für diesen Bereich. Hier wird bei jedem Termin gereinigt."],
            ["Personalraum", "Küche und Pausenbereich mit eigenen Tüchern."],
          ],
        },
      ],
    },
    {
      id: "plan",
      title: "Ihr Hygieneplan ist die Grundlage",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Plan ansehen", text: "Wir gehen Ihren Hygieneplan mit Ihnen durch. Er bestimmt, was desinfiziert wird." },
            { title: "Aufgaben trennen", text: "Wir halten fest, was wir übernehmen und was in Ihren Händen bleibt." },
            { title: "Mittel abstimmen", text: "Reinigungs- und Desinfektionsmittel legen wir vorher mit Ihnen fest." },
            { title: "Reinigen", text: "Wir arbeiten nach diesem Plan. Ändert er sich, passen wir unsere Arbeit an." },
          ],
        },
      ],
    },
    {
      id: "farben",
      title: "Getrennte Tücher für getrennte Bereiche",
      blocks: [
        {
          kind: "text",
          text: "Damit nichts verschleppt wird, hat jeder Bereich seine eigene Tuchfarbe. Was in Behandlungsräumen zusätzlich gilt, richtet sich nach Ihrem Hygieneplan.",
        },
        {
          kind: "tuecher",
          items: [
            { farbe: "rot", title: "Rot", text: "WC und Sanitär" },
            { farbe: "gelb", title: "Gelb", text: "Waschbecken" },
            { farbe: "blau", title: "Blau", text: "Möbel und Flächen" },
            { farbe: "gruen", title: "Grün", text: "Küche und Pausenraum" },
          ],
        },
      ],
    },
    {
      id: "vertrauen",
      title: "Schlüssel, Unterlagen, Diskretion",
      blocks: [
        {
          kind: "text",
          text: "Wir arbeiten in sensiblen Räumen. Sorgfalt im Umgang mit Einrichtung und Unterlagen gehört deshalb zum Auftrag.",
        },
        {
          kind: "liste",
          items: [
            "Unterlagen und Bildschirme fassen wir nicht an.",
            "Wer Schlüssel hat und wer wann Zugang bekommt, halten wir schriftlich fest.",
            "Ihr fester Ansprechpartner ist der Inhaber persönlich.",
          ],
        },
      ],
    },
    {
      id: "nachweis",
      title: "Nachweise für Ihr Qualitätsmanagement",
      blocks: [
        {
          kind: "text",
          text: "Praxen müssen zeigen können, dass Abläufe eingehalten werden. Auf Wunsch dokumentieren wir unsere Einsätze als Protokoll (PDF), zum Beispiel für Ihr Qualitätsmanagement oder eine Begehung. Den Umfang vereinbaren wir je Objekt. Sie finden die Dokumente auch im [Kundenportal SecureOps](/secureops). Wie wir unsere Arbeit prüfen, steht unter [So arbeiten wir](/qualitaetsmanagement).",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Reinigen Sie auch während der Sprechzeiten?",
      answer: "In der Regel reinigen wir außerhalb der Sprechzeiten, damit Ihr Betrieb ungestört läuft. Einzelne Leistungen tagsüber sind nach Absprache möglich.",
    },
    {
      question: "Übernehmen Sie auch die Desinfektion?",
      answer: "Grundlage ist Ihr Hygieneplan. Welche Flächen desinfizierend gereinigt werden und mit welchen Mitteln, legen wir vorab gemeinsam mit Ihnen fest.",
    },
    {
      question: "Was kostet die Praxisreinigung?",
      answer: "Das hängt von Fläche, Zahl der Räume, Turnus und Ihrem Hygieneplan ab. Nach einer kostenlosen Besichtigung bekommen Sie ein schriftliches Angebot.",
    },
    {
      question: "Wer kommt zu uns?",
      answer:
        "Das klären wir bei der Besichtigung. Wer Schlüssel hat und wer wann Zugang bekommt, halten wir schriftlich fest.",
    },
    {
      question: "Wie lange läuft der Vertrag?",
      answer: "Laufzeit und Kündigung stehen im Angebot. Sie sehen beides, bevor Sie sich entscheiden.",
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
      question: "Wer ist unser Ansprechpartner?",
      answer: "Ihr fester Ansprechpartner ist der Inhaber persönlich, vom Angebot bis zum laufenden Betrieb. Sie landen nicht in einem Callcenter.",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Plan, Ablauf und Kosten der regelmäßigen Reinigung." },
      { href: "/leistungen/fenster-glasreinigung", title: "Fenster- und Glasreinigung", line: "Auch für Eingangstüren und Trennwände aus Glas." },
      { href: "/leistungen/grundreinigung", title: "Grundreinigung", line: "Vor der Eröffnung oder nach einem Umbau." },
    ],
  },
  cta: { title: "Sollen wir uns Ihre Praxis ansehen?", text: "Gern außerhalb der Sprechzeiten. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
