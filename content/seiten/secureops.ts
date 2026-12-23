import type { PageContent } from "@/content/types";

export const SECUREOPS: PageContent = {
  path: "/secureops",
  meta: {
    title: "SecureOps: Kundenportal für die Gebäudereinigung",
    description:
      "SecureOps ist das Kundenportal von Saubermatik: Melde-QR ohne App, Anfragen mit Status und Dokumente als PDF. Es gehört zur Reinigung und kostet nicht extra.",
  },
  crumb: "SecureOps",
  h1: "SecureOps, unser Kundenportal",
  lead:
    "SecureOps ersetzt keine Reinigung. Es macht sie nachvollziehbar. Wer im Haus etwas bemerkt, scannt einen QR-Code und schreibt uns direkt. Als Kunde sehen Sie Ihre Anfragen mit Status und finden Ihre Dokumente an einem Ort. Das Portal gehört zu unserer Leistung und kostet nicht extra.",
  sections: [
    {
      id: "funktionen",
      title: "Drei Funktionen, mehr nicht",
      blocks: [
        {
          kind: "text",
          text: "Ein Portal hilft nur, wenn man es nicht erklären muss. Deshalb hat SecureOps genau drei Funktionen:",
        },
        {
          kind: "angaben",
          items: [
            { term: "Melde-QR", text: "Der Code hängt im Objekt. Scannen, kurz beschreiben, absenden. Ohne App und ohne Anmeldung." },
            { term: "Anfragen mit Status", text: "Sie sehen, was eingegangen ist, woran wir arbeiten und was erledigt ist. Ohne anzurufen." },
            { term: "Dokumente", text: "Protokolle und Unterlagen als PDF. Den Umfang vereinbaren wir je Objekt." },
          ],
        },
      ],
    },
    {
      id: "warum",
      title: "Warum wir das gebaut haben",
      blocks: [
        {
          kind: "text",
          text: [
            "Beschwerden über die Reinigung landen meist bei der Verwaltung. Die muss nachfragen, weiterleiten und wieder Bescheid geben. Oft weiß am Ende niemand mehr, was wirklich war.",
            "Wir wollten das anders. Wer etwas zu melden hat, zum Beispiel einen übersehenen Bereich, einen vollen Container oder einen Schaden, schreibt uns direkt. Die Meldung ist erfasst und geht nicht verloren.",
          ],
        },
      ],
    },
    {
      id: "alltag",
      title: "Was bringt das im Alltag?",
      blocks: [
        {
          kind: "tabelle",
          caption: "Nutzen von SecureOps nach Kundengruppe",
          head: ["Für", "Das wird einfacher"],
          rows: [
            ["[Hausverwaltungen und WEG](/zielgruppen/hausverwaltungen)", "Meldungen zur Reinigung kommen direkt zu uns. Für die Eigentümerversammlung gibt es bei Bedarf Unterlagen als PDF."],
            ["[Büro und Gewerbe](/zielgruppen/buero-gewerbe)", "Eine Bitte an die Reinigung braucht keinen Zettel und keinen Anruf mehr."],
            ["[Praxen](/zielgruppen/praxen-gesundheitswesen)", "Protokolle für das Qualitätsmanagement liegen an einem Ort."],
          ],
        },
      ],
    },
    {
      id: "grenzen",
      title: "Was SecureOps nicht ist",
      blocks: [
        {
          kind: "text",
          text: "SecureOps ist kein Überwachungssystem und soll keines sein. Es ersetzt auch nicht das Gespräch. Sie haben bei uns einen festen Ansprechpartner statt Callcenter.",
        },
        {
          kind: "umfang",
          ja: {
            title: "Das gibt es",
            items: ["Meldungen mit Status", "Protokolle als PDF, Umfang je Objekt", "Einen persönlichen Zugang nur für Ihre Objekte"],
          },
          nein: {
            title: "Das gibt es nicht",
            items: ["GPS oder Zeiterfassung", "Fotos von Menschen, die bei uns arbeiten", "Eine Software, die Sie kaufen müssen"],
          },
        },
      ],
    },
    {
      id: "start",
      title: "So bekommen Sie Ihren Zugang",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Objekt ansehen", text: "Wir sehen uns das Objekt an und klären, was dokumentiert werden soll." },
            { title: "Angebot", text: "Sie bekommen ein Angebot für die Reinigung. SecureOps ist darin enthalten." },
            { title: "Zugang", text: "Zum Start der Zusammenarbeit richten wir Ihren Zugang ein und bringen bei Bedarf den Melde-QR im Objekt an." },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Kostet SecureOps extra?",
      answer: "Nein. SecureOps ist Teil unserer Dienstleistung, keine separate Software, die Sie kaufen. Was wir dokumentieren, stimmen wir je Objekt mit Ihnen ab.",
    },
    {
      question: "Wer kann auf meine Objektdaten zugreifen?",
      answer: "Ihr Zugang ist persönlich und auf Ihre Objekte beschränkt. Andere Kunden sehen Ihre Daten nicht.",
    },
    {
      question: "Wird jemand überwacht?",
      answer:
        "Nein. SecureOps nutzt weder GPS noch Zeiterfassung und speichert keine Mitarbeiterfotos. Es geht darum, geleistete Arbeit nachvollziehbar zu machen, nicht darum, Menschen zu kontrollieren. Was erfasst wird, richtet sich nach dem Objekt und den geltenden Datenschutzregeln.",
    },
    {
      question: "Was passiert mit einer Meldung über den Melde-QR?",
      answer: "Sie kommt direkt bei uns an. Wir kümmern uns darum. Die Meldung bleibt mit ihrem Status nachvollziehbar erfasst.",
    },
    {
      question: "Bekomme ich auch ohne Portal Nachweise?",
      answer: "Ja. Wenn Sie das Portal nicht nutzen möchten, stellen wir Ihnen die Nachweise auf Anfrage zur Verfügung.",
    },
    {
      question: "Haben Sie SecureOps wirklich selbst entwickelt?",
      answer: "Ja. Wir haben das Kundenportal selbst entwickelt und entwickeln es aus der Praxis heraus laufend weiter.",
    },
  ],
  cta: { title: "SecureOps an Ihrem Objekt ansehen?", text: "Am besten zeigen wir es Ihnen vor Ort. Schreiben Sie uns kurz, um welches Objekt es geht." },
  updatedAt: "2026-12-23",
};
