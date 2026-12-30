import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";

export const messstetten: CityContent = {
  slug: "messstetten",
  path: "/standorte/messstetten",
  line: "Hier sitzen wir.",
  meta: {
    title: "Reinigungsfirma Meßstetten: Büro und Fenster | Saubermatik",
    absoluteTitle: true,
    description:
      "Büroreinigung und Fensterreinigung in Meßstetten, für Firmen und privat. Saubermatik sitzt in Meßstetten. Kostenlose Besichtigung. Telefon 0151 29860059.",
  },
  crumb: "Meßstetten",
  h1: "Reinigung in Meßstetten: Büro und Fenster",
  lead:
    "Saubermatik sitzt in Meßstetten. Wir reinigen Büros, Praxen und Fenster, für Firmen und für Privatleute. Besichtigung und Angebot sind kostenlos.",
  bild: { photo: "glasStange" },
  direkt: true,
  sections: [
    {
      id: "buero",
      title: "Büroreinigung in Meßstetten",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir reinigen [Büros und Gewerbe](/zielgruppen/buero-gewerbe) regelmäßig nach einem festen Plan. Welche Räume wie oft drankommen, steht in einer schriftlichen Liste. In [Praxen](/zielgruppen/praxen-gesundheitswesen) richten wir uns nach Ihrem Hygieneplan.",
          ],
        },
      ],
    },
    {
      id: "fenster",
      title: "Fensterreinigung in Meßstetten",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir putzen [Fenster](/leistungen/fenster-glasreinigung) an Büros, Läden und Wohnhäusern, auf Wunsch mit Rahmen. Einmalig oder mit festen Terminen.",
            "Auch für [Privathaushalte](/zielgruppen/privathaushalte). Schicken Sie uns gern vorab ein Foto per WhatsApp.",
          ],
        },
      ],
    },
    {
      id: "vor-ort",
      title: "Kurzer Weg",
      blocks: [
        {
          kind: "text",
          text: "Unser Büro ist in der Schelmenwasenstraße 11 in Meßstetten. Wir kommen auch in die Ortsteile, zum Beispiel nach Tieringen, Hartheim oder Heinstetten.",
        },
      ],
    },
    leistungenIn("Meßstetten"),
  ],
  faq: [
    { question: "Reinigen Sie auch kleine Büros?", answer: "Ja. Schreiben Sie uns, wie groß die Fläche ist und wie oft wir kommen sollen." },
    { question: "Putzen Sie auch bei Privatleuten die Fenster?", answer: "Ja, in Meßstetten und in der Umgebung." },
    { question: "Was kostet das?", answer: "Das hängt von Fläche, Zustand und Häufigkeit ab. Sie kennen den Preis, bevor wir anfangen." },
  ],
  cta: {
    title: "Besichtigung in Meßstetten vereinbaren",
    text: "Rufen Sie an oder schreiben Sie kurz, um was es geht. Besichtigung und Angebot sind kostenlos und unverbindlich.",
  },
  updatedAt: "2026-12-30",
};
