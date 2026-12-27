import type { CityContent } from "@/content/types";

export const balingen: CityContent = {
  slug: "balingen",
  path: "/standorte/balingen",
  line: "Büro, Praxis, Treppenhaus und Fenster.",
  meta: {
    title: "Gebäudereinigung Balingen: Büro, Treppenhaus, Fenster | Saubermatik",
    absoluteTitle: true,
    description:
      "Büro, Praxis, Treppenhaus, Fenster und Raffstore in Balingen reinigen lassen. Der Inhaber kommt selbst. Kostenlose Besichtigung. Telefon 0151 29860059.",
  },
  crumb: "Balingen",
  h1: "Gebäudereinigung in Balingen für Büro, Praxis und Treppenhaus",
  lead:
    "Saubermatik reinigt in Balingen Büros, Praxen und Treppenhäuser nach festem Plan. Dazu kommen Fenster und Raffstore. Ihr Ansprechpartner ist der Inhaber Metin Altinsoy. Er schaut sich das Gebäude an, macht das Angebot und arbeitet selbst mit.",
  bild: { photo: "glasStange" },
  direkt: true,
  sections: [
    {
      id: "buero",
      title: "Büro und Praxis",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir legen mit Ihnen fest, welche Räume wie oft gereinigt werden. Das steht in einer schriftlichen Liste. So wissen beide Seiten, was zur Arbeit gehört. In Praxen richten wir uns nach Ihrem Hygieneplan.",
          ],
        },
      ],
    },
    {
      id: "treppenhaus",
      title: "Treppenhaus für Hausverwaltungen und Eigentümer",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir reinigen Eingänge, Stufen und Geländer an festen Tagen. Auf Wunsch halten wir fest, was wann erledigt wurde. Mehr dazu steht auf der Seite für [Hausverwaltungen](/zielgruppen/hausverwaltungen).",
          ],
        },
      ],
    },
    {
      id: "fenster",
      title: "Fenster und Raffstore",
      blocks: [
        {
          kind: "text",
          text: [
            "[Fenster](/leistungen/fenster-glasreinigung) reinigen wir innen und außen. [Raffstore](/leistungen/raffstore-lamellenreinigung) sind die Außenjalousien aus Metall. Wir reinigen die Lamellen mit weichen Bürsten und reinem Wasser, ohne Hochdruck. Beides machen wir auch für Privatleute.",
          ],
        },
      ],
    },
  ],
  faq: [
    { question: "Was kostet Treppenhausreinigung in Balingen?", answer: "Das hängt von Stockwerken, Fläche und Häufigkeit ab. Sie kennen den Preis, bevor wir anfangen." },
    { question: "Können Sie einen anderen Reinigungsdienst ablösen?", answer: "Ja. Nennen Sie uns das Ende Ihres jetzigen Vertrags. Wir planen den Start passend dazu." },
    { question: "Was passiert bei Urlaub oder Krankheit?", answer: "Das regeln wir vor dem Start schriftlich mit Ihnen." },
  ],
  cta: {
    title: "Besichtigung in Balingen vereinbaren",
    text: "Rufen Sie an oder schreiben Sie kurz, um welches Gebäude es geht. Besichtigung und Angebot sind kostenlos und unverbindlich.",
  },
  updatedAt: "2026-12-27",
};
