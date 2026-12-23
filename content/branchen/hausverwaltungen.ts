import type { AudienceContent } from "@/content/types";

export const hausverwaltungen: AudienceContent = {
  slug: "hausverwaltungen",
  objekt: "wohnanlage",
  path: "/zielgruppen/hausverwaltungen",
  serviceType: "Gebäudereinigung und Objektbetreuung für Hausverwaltungen",
  meta: {
    title: "Gebäudereinigung für Hausverwaltungen und WEG",
    description:
      "Treppenhaus, Hausmeisterservice, Grünpflege und Winterdienst für Hausverwaltungen und WEG. Ein Ansprechpartner, Kosten je Objekt, Protokoll auf Wunsch.",
  },
  crumb: "Hausverwaltungen und WEG",
  h1: "Gebäudereinigung für Hausverwaltungen",
  lead:
    "Treppenhaus, Mülltonnen, Hecken, Schnee: Jedes Haus bringt viele kleine Aufgaben mit. Im Zollernalbkreis und in der Nachbarschaft übernehmen wir sie als ein Betrieb mit einem Ansprechpartner. Für jedes Objekt gibt es einen schriftlichen Plan. Die Kosten weisen wir je Objekt aus. Wer im Haus etwas zur Reinigung melden möchte, scannt einen QR-Code und schreibt uns direkt.",
  bild: { scene: "objekt-melden" },
  facts: [
    { term: "Leistungen", text: "Innen, außen und im Winter" },
    { term: "Kosten", text: "Getrennt nach Objekt und Leistung" },
    { term: "Meldungen", text: "QR-Code im Haus, ohne App" },
    { term: "Ansprechpartner", text: "Der Inhaber persönlich" },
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
            { href: "/leistungen/winterdienst", title: "Winterdienst", line: "Räumen und Streuen nach schriftlicher Vereinbarung." },
            { href: "/leistungen/fenster-glasreinigung", title: "Fenster und Glas", line: "Auch im Treppenhaus und an Eingängen." },
            { href: "/leistungen/entruempelung", title: "Nach dem Auszug", line: "Räumen und besenrein übergeben, auf Wunsch danach gründlich reinigen." },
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
    },
    {
      id: "pflicht",
      // Mit weichen Trennzeichen, damit das Wort auf kleinen Handys umbricht.
      title: "Wer trägt die Verkehrs\u00adsicherungs\u00adpflicht?",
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
          text: "Wir weisen die Kosten je Objekt und Leistung aus. Vor dem Start legen wir fest, was getrennt auf der Rechnung stehen soll, zum Beispiel Treppenhaus, Außenanlagen und Winterdienst. Das hilft bei der Nebenkostenabrechnung.",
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
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Liste schicken", text: "Adressen, Etagen, Wohnungen und was übernommen werden soll. Stichworte reichen." },
            { title: "Ansehen", text: "Wir gehen gemeinsam durch die Objekte. Kostenlos und unverbindlich." },
            { title: "Angebot je Objekt", text: "Sie sehen für jedes Haus, was wir tun und was es kostet." },
            { title: "Übergabe", text: "Wir übernehmen Schlüssel und Kontakte. Auf Wunsch bringen wir einen Aushang für die Bewohner mit." },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Können wir mit einem Haus anfangen?",
      answer: "Ja. Sie können mit einem Haus beginnen und später weitere dazunehmen.",
    },
    {
      question: "Melden Sie Schäden, die Ihnen auffallen?",
      answer:
        "Ja. Defekte Lampen, lose Geländer oder Sturmschäden melden wir Ihnen, wenn wir sie bei der Arbeit sehen. Fachbetriebe koordinieren wir nach Ihrer Freigabe.",
    },
    {
      question: "Wie ist die Vertretung geregelt?",
      answer: "Vertretung und Kapazität regeln wir vor Leistungsbeginn schriftlich.",
    },
    {
      question: "Wer schreibt den Aushang für das Haus?",
      answer: "Auf Wunsch machen wir das. Darauf steht, wer reinigt, an welchem Tag und wie man etwas meldet.",
    },
  ],
  related: {
    items: [
      { href: "/wissen/kosten-treppenhausreinigung", title: "Ratgeber: Was kostet Treppenhausreinigung?", line: "Diese Punkte entscheiden über den Preis." },
      { href: "/wissen/raeum-und-streupflicht", title: "Ratgeber: Räum- und Streupflicht", line: "Zeiten und Regeln in den Städten der Region." },
      { href: "/secureops", title: "Kundenportal SecureOps", line: "Meldungen, Status und Dokumente an einem Ort." },
    ],
  },
  cta: { title: "Welches Haus macht Ihnen die meiste Arbeit?", text: "Fangen wir damit an. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
