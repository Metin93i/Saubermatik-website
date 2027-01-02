import type { PageContent } from "@/content/types";

export const SECUREOPS: PageContent = {
  path: "/secureops",
  meta: {
    title: "SecureOps: Kundenportal zur Gebäudereinigung",
    description:
      "SecureOps ist das Kundenportal von Saubermatik: Melde-QR ohne App und jede Meldung mit Status. Es gehört zur Reinigung und kostet nicht extra.",
  },
  crumb: "SecureOps",
  h1: "SecureOps, unser Kundenportal",
  lead:
    "SecureOps ist das Kundenportal von Saubermatik. Wer im Haus etwas bemerkt, scannt einen QR-Code und schreibt uns direkt. Sie sehen Ihre Meldungen mit Status an einem Ort. Das gehört zu unserer Leistung und kostet nicht extra.",
  sections: [
    {
      id: "funktionen",
      title: "Zwei Funktionen, mehr nicht",
      blocks: [
        {
          kind: "text",
          text: "Ein Portal hilft nur, wenn man es nicht erklären muss. Deshalb hat SecureOps genau zwei Funktionen:",
        },
        {
          kind: "angaben",
          items: [
            { term: "Melde-QR", text: "Der Code hängt im Objekt. Scannen, kurz beschreiben, absenden. Ohne App und ohne Anmeldung." },
            { term: "Meldungen mit Status", text: "Sie sehen, was eingegangen ist, woran wir arbeiten und was erledigt ist. Ohne anzurufen." },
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
            "Wir wollten das anders. Wer etwas zu melden hat, zum Beispiel einen übersehenen Bereich, einen vollen Container oder einen Schaden, schreibt uns direkt. Die Meldung ist erfasst und bleibt mit ihrem Status nachvollziehbar.",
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
            ["[Hausverwaltungen und WEG](/zielgruppen/hausverwaltungen)", "Meldungen zur Reinigung kommen direkt zu uns. Sie müssen nichts weiterleiten."],
            ["[Büro und Gewerbe](/zielgruppen/buero-gewerbe)", "Eine Bitte an die Reinigung braucht keinen Zettel und keinen Anruf mehr."],
            ["[Praxen](/zielgruppen/praxen-gesundheitswesen)", "Das Team meldet Anliegen mit einem Scan, ohne dass jemand anrufen muss."],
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
          text: "SecureOps ist kein Überwachungssystem und soll keines sein. Es ersetzt auch nicht das Gespräch. Sie können uns weiterhin anrufen oder schreiben.",
        },
        {
          kind: "umfang",
          ja: {
            title: "Das gibt es",
            items: ["Meldungen mit Status", "Einen persönlichen Zugang nur für Ihre Objekte"],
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
            { title: "Objekt beschreiben", text: "Sie nennen uns das Objekt. Wir klären mit Ihnen, wo der Melde-QR hängen soll." },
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
      answer: "Nein. SecureOps ist Teil unserer Dienstleistung, keine separate Software, die Sie kaufen. Den Umfang stimmen wir je Objekt mit Ihnen ab.",
    },
    {
      question: "Was sehe ich in meinem Zugang?",
      answer: "Nur die Daten Ihrer eigenen Objekte. Ihr Zugang ist persönlich.",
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
      question: "Muss ich das Portal nutzen?",
      answer: "Nein. Sie können uns auch anrufen oder per WhatsApp schreiben.",
    },
    {
      question: "Haben Sie SecureOps wirklich selbst entwickelt?",
      answer: "Ja. Wir haben das Kundenportal selbst entwickelt und entwickeln es aus der Praxis heraus laufend weiter.",
    },
  ],
  cta: { title: "SecureOps für Ihr Objekt nutzen?", text: "Wir zeigen es Ihnen gern am Telefon oder am Bildschirm. Schreiben Sie uns kurz, um welches Objekt es geht." },
  updatedAt: "2027-01-02",
};
