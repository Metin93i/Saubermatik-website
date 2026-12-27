import type { CityContent } from "@/content/types";

export const albstadt: CityContent = {
  slug: "albstadt",
  path: "/standorte/albstadt",
  line: "Gleich neben Meßstetten.",
  meta: {
    title: "Gebäudereinigung Albstadt: Treppenhaus, Fenster, Büro | Saubermatik",
    absoluteTitle: true,
    description:
      "Treppenhaus, Fenster, Raffstore und Büro in Albstadt reinigen lassen. Saubermatik kommt aus Meßstetten. Kostenlose Besichtigung. Telefon 0151 29860059.",
  },
  crumb: "Albstadt",
  h1: "Reinigung in Albstadt: Treppenhaus, Fenster und Büro",
  lead:
    "Saubermatik kommt aus Meßstetten. Das liegt direkt neben Albstadt, der Weg ist also kurz. Sie sprechen immer mit dem Inhaber Metin Altinsoy.",
  bild: { photo: "raffstoreBuero" },
  direkt: true,
  sections: [
    {
      id: "treppenhaus",
      title: "Treppenhausreinigung in Albstadt",
      blocks: [
        {
          kind: "text",
          text: [
            "Für [Hausverwaltungen](/zielgruppen/hausverwaltungen), Vermieter und Eigentümergemeinschaften. Wir kommen an festen Tagen und reinigen Eingang, Stufen, Geländer und Podeste. Der Umfang steht vorher in einer Liste.",
          ],
        },
      ],
    },
    {
      id: "fenster",
      title: "Fensterreinigung in Albstadt",
      blocks: [
        {
          kind: "text",
          text: [
            "Für Wohnhäuser, Büros und Läden. Wir reinigen [Fenster](/leistungen/fenster-glasreinigung) und auf Wunsch auch die Rahmen. An vielen Gebäuden arbeiten wir vom Boden aus mit einer langen Stange und reinem Wasser.",
          ],
        },
      ],
    },
    {
      id: "raffstore",
      title: "Raffstore und Außenjalousien",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir reinigen [Raffstore](/leistungen/raffstore-lamellenreinigung) mit weichen Bürsten, ohne Hochdruck. Vorher schauen wir nach sichtbaren Schäden.",
          ],
        },
      ],
    },
    {
      id: "buero",
      title: "Büro und Praxis",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir reinigen nach einem Plan, der zu Ihren Öffnungszeiten passt. In Praxen gilt Ihr Hygieneplan.",
          ],
        },
      ],
    },
  ],
  faq: [
    { question: "Wie bekomme ich schnell einen Preis?", answer: "Schicken Sie ein Foto per WhatsApp. Schreiben Sie dazu, wie viele Fenster, Raffstore oder Stockwerke es sind." },
  ],
  cta: {
    title: "Jetzt anfragen",
    text: "Rufen Sie an oder schicken Sie ein Foto. Besichtigung und Angebot sind kostenlos und unverbindlich.",
  },
  updatedAt: "2026-12-27",
};
