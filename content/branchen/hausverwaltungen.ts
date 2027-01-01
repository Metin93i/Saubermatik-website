import type { AudienceContent } from "@/content/types";

export const hausverwaltungen: AudienceContent = {
  slug: "hausverwaltungen",
  path: "/zielgruppen/hausverwaltungen",
  serviceType: "Gebäudereinigung und Objektbetreuung für Hausverwaltungen",
  wo: "Wo betreuen wir Ihre Häuser?",
  meta: {
    title: "Reinigung für Hausverwaltungen im Zollernalbkreis",
    absoluteTitle: true,
    description:
      "Treppenhaus, Hausmeisterservice, Fenster und Grünpflege für Hausverwaltungen und WEG. Alles von einem Betrieb, Kosten je Objekt, Protokoll auf Wunsch.",
  },
  knopfText: "Besichtigung vereinbaren",
  crumb: "Hausverwaltungen und WEG",
  h1: "Gebäudereinigung für Hausverwaltungen",
  lead:
    "Saubermatik Reinigungsservice übernimmt Treppenhaus, Mülltonnen und Grünpflege für Hausverwaltungen, Vermieter und Eigentümergemeinschaften (WEG). Für jedes Haus gibt es einen schriftlichen Plan. Die Kosten weisen wir je Objekt aus.",
  bild: { scene: "objekt-hausmeister" },
  bewertung: true,
  facts: [
    { term: "Kosten", text: "Getrennt nach Objekt und Leistung" },
    { term: "Meldungen", text: "QR-Code im Haus, ohne App" },
    { term: "Angebot", text: "Kostenlos und unverbindlich" },
    { term: "Gebiet", text: "Zollernalbkreis, Rottweil und Umgebung" },
  ],
  sections: [
    {
      id: "leistungen",
      title: "Was wir für Ihre Häuser übernehmen",
      blocks: [
        {
          kind: "links",
          items: [
            { href: "/leistungen/treppenhausreinigung", title: "Treppenhaus", line: "Stufen, Eingang, Handläufe und Briefkästen nach festem Plan." },
            { href: "/leistungen/hausmeisterservice", title: "Hausmeisterservice", line: "Kontrollgänge, Mülltonnen und kleine Arbeiten." },
            { href: "/leistungen/gruenanlagenpflege", title: "Außenanlagen", line: "Rasen, Hecken, Beete und Laub." },
            { href: "/leistungen/fenster-glasreinigung", title: "Fenster und Glas", line: "Auch im Treppenhaus und an Eingängen." },
            { href: "/leistungen/entruempelung", title: "Nach dem Auszug", line: "Räumen und besenrein übergeben, auf Wunsch danach gründlich reinigen." },
            { href: "/leistungen/winterdienst", title: "Winterdienst", line: "Räumen und Streuen nach schriftlicher Vereinbarung." },
          ],
        },
      ],
    },
    {
      id: "meldungen",
      title: "Weniger Anrufe für Sie",
      blocks: [
        {
          kind: "text",
          text: "Beschwerden über einen vollen Container oder einen übersehenen Bereich landen sonst bei Ihnen. Sie rufen dann uns an und geben später Rückmeldung. Mit dem QR-Code im Haus geht es ohne Umweg:",
        },
        {
          kind: "schritte",
          items: [
            { title: "Scannen", text: "Der Code hängt im Objekt. Es braucht keine App und keine Anmeldung." },
            { title: "Melden", text: "Kurz beschreiben, was aufgefallen ist. Die Meldung kommt direkt zu uns." },
            { title: "Erledigt", text: "Sie sehen den Status im Kundenportal, ohne nachzufragen." },
          ],
        },
        {
          kind: "text",
          text: "Das Kundenportal heißt [SecureOps](/secureops). Es gehört zu unserer Leistung und kostet nicht extra.",
        },
      ],
      danach: { scene: "objekt-melden", position: "50% 75%" },
    },
    {
      id: "pflicht",
      title: "Wer sorgt für sichere Wege?",
      blocks: [
        {
          kind: "text",
          text: "Wege, Treppen und Zufahrten müssen sicher sein, besonders bei Eis und Laub. Verantwortlich ist zuerst der Eigentümer, in einer WEG die Gemeinschaft der Eigentümer. Die Verwaltung organisiert das für sie. Aufgaben lassen sich übertragen, aber nur mit klaren Regeln. Deshalb steht im Vertrag, welche Flächen dazugehören, wann wir ausrücken und welches Streumittel wir nutzen.",
        },
        {
          kind: "hinweis",
          text: "Die Verkehrssicherungspflicht übernehmen wir nur auf Grundlage einer klaren schriftlichen Vereinbarung. Ihre Kontroll- und Überwachungspflicht als Auftraggeber bleibt bestehen.",
        },
      ],
    },
    {
      id: "abrechnung",
      title: "Kosten, die Sie zuordnen können",
      blocks: [
        {
          kind: "text",
          text: "Wir weisen die Kosten je Objekt und Leistung aus. Vor dem Start legen wir fest, was getrennt auf der Rechnung stehen soll, zum Beispiel Treppenhaus, Außenanlagen und Hausmeister. Das hilft bei der Nebenkostenabrechnung.",
        },
        {
          kind: "hinweis",
          text: "Ob die Kosten umlagefähig sind, richtet sich nach Mietvertrag und § 2 BetrKV.",
        },
        {
          kind: "text",
          text: "Bei Bedarf stellen wir Unterlagen als PDF zusammen, zum Beispiel für die Eigentümerversammlung.",
        },
      ],
    },
    {
      id: "start",
      title: "So starten wir",
      knopf: true,
      blocks: [
        {
          kind: "text",
          text: [
            "Schicken Sie uns eine Liste mit Adressen, Etagen, Wohnungen und dem, was übernommen werden soll, zum Beispiel als PDF. Stichworte reichen. Danach gehen wir gemeinsam durch die Häuser. Das ist kostenlos und unverbindlich. Sie bekommen für jedes Haus ein eigenes Angebot.",
            "Zum Start übernehmen wir Schlüssel und Kontakte. Auf Wunsch bringen wir einen Aushang für die Bewohner mit.",
            "Sie holen mehrere Angebote ein? Ein [Muster für das Leistungsverzeichnis](/wissen/reinigungsangebote-vergleichen#muster) steht im Ratgeber. Wie es danach weitergeht, lesen Sie unter [So arbeiten wir](/qualitaetsmanagement).",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Arbeiten Sie auch für Vermieter mit nur einem Haus?",
      answer: "Ja. Und Hausverwaltungen können mit einem Haus beginnen und später weitere dazunehmen.",
    },
    {
      question: "Melden Sie Schäden, die Ihnen auffallen?",
      answer:
        "Ja. Defekte Lampen, lose Geländer oder Sturmschäden melden wir Ihnen, wenn wir sie bei der Arbeit sehen. Fachbetriebe koordinieren wir nach Ihrer Freigabe.",
    },
    {
      question: "Wie ist die Vertretung geregelt?",
      answer: "Vor dem Start halten wir schriftlich fest, wie es bei Urlaub oder Krankheit weitergeht.",
    },
    {
      question: "Wie lösen wir eine andere Reinigungsfirma ab?",
      answer:
        "Nennen Sie uns das Ende des jetzigen Vertrags. Wir planen den Start passend dazu. Alle Schritte stehen im Ratgeber [Reinigungsfirma wechseln](/wissen/reinigungsfirma-wechseln).",
    },
    {
      question: "Wie lange läuft der Vertrag?",
      answer: "Laufzeit und Kündigung stehen im Angebot. Sie sehen beides, bevor Sie sich entscheiden.",
    },
    {
      question: "Wer schreibt den Aushang für das Haus?",
      answer: "Auf Wunsch machen wir das. Darauf steht, wer reinigt, an welchem Tag und wie man etwas meldet.",
    },
  ],
  related: {
    items: [
      { href: "/wissen/kosten-treppenhausreinigung", title: "Ratgeber: Was kostet Treppenhausreinigung?", line: "Diese Punkte entscheiden über den Preis." },
      { href: "/wissen/kehrwoche", title: "Ratgeber: Kehrwoche", line: "Wer putzen muss und wann eine Firma übernehmen darf." },
      { href: "/secureops", title: "Kundenportal SecureOps", line: "Meldungen und ihr Status an einem Ort." },
    ],
  },
  cta: { title: "Welches Haus macht Ihnen die meiste Arbeit?", text: "Fangen wir damit an. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2027-01-01",
};
