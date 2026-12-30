import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";

export const rottweil: CityContent = {
  slug: "rottweil",
  path: "/standorte/rottweil",
  line: "Büros, Fenster und Treppenhäuser.",
  meta: {
    title: "Reinigung Rottweil: Büro, Fenster, Treppenhaus | Saubermatik",
    absoluteTitle: true,
    description:
      "Büros, Praxen, Fenster und Treppenhäuser in Rottweil reinigen lassen. Kostenlose Besichtigung. Telefon 0151 29860059.",
  },
  crumb: "Rottweil",
  h1: "Reinigung in Rottweil: Büro, Fenster und Treppenhaus",
  lead:
    "Sie suchen jemanden, der in Rottweil gründlich reinigt? Saubermatik kommt aus Meßstetten zu Ihnen.",
  bild: { photo: "glasfassade" },
  direkt: true,
  sections: [
    {
      id: "buero",
      title: "Büros und Praxen",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir kommen nach einem festen Plan. Tage und Uhrzeiten sprechen wir mit Ihnen ab. In Praxen richten wir uns nach Ihrem Hygieneplan.",
          ],
        },
      ],
    },
    {
      id: "fenster",
      title: "Fenster",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir reinigen [Fenster](/leistungen/fenster-glasreinigung) innen und außen, auf Wunsch auch die Rahmen. Außen nutzen wir oft eine lange Stange mit Bürste und entmineralisiertem Wasser. So brauchen wir an vielen Gebäuden keine Hebebühne.",
          ],
        },
      ],
    },
    {
      id: "treppenhaus",
      title: "Treppenhäuser",
      blocks: [
        {
          kind: "text",
          text: [
            "[Hausverwaltungen](/zielgruppen/hausverwaltungen) bekommen feste Termine und einen Ansprechpartner. Auf Wunsch schreiben wir auf, was wann erledigt wurde.",
          ],
        },
      ],
    },
    {
      id: "raffstore",
      title: "Raffstore",
      blocks: [
        {
          kind: "text",
          text: [
            "[Raffstore](/leistungen/raffstore-lamellenreinigung) sind die Außenjalousien aus Metall vor Ihren Fenstern. Wir reinigen die Lamellen mit weichen Bürsten und reinem Wasser. Wir arbeiten ohne Hochdruck. Vorher prüfen wir, ob Schäden zu sehen sind.",
          ],
        },
      ],
    },
    {
      id: "fuer-wen",
      title: "Für wen wir arbeiten",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir arbeiten für Büros, Praxen und Hausverwaltungen. Auch Privatleute sind willkommen, zum Beispiel für Fenster und Raffstore am Wohnhaus.",
          ],
        },
      ],
    },
    leistungenIn("Rottweil"),
    {
      id: "ablauf",
      title: "So läuft es ab",
      layout: "breit",
      blocks: [
        {
          kind: "schritte",
          items: [
            { title: "Melden", text: "Sie rufen an oder schicken ein Foto per WhatsApp." },
            { title: "Ansehen", text: "Wir schauen uns alles an. Das kostet nichts." },
            { title: "Angebot", text: "Sie bekommen ein schriftliches Angebot. Es ist unverbindlich." },
            { title: "Reinigen", text: "Wir vereinbaren einen Termin und reinigen." },
          ],
        },
      ],
    },
  ],
  faq: [
    { question: "Was kostet die Reinigung?", answer: "Das hängt von Größe, Anzahl und Höhe ab. Sie kennen den Preis, bevor wir anfangen." },
    { question: "Wie schnell bekomme ich Antwort?", answer: "Meist innerhalb eines Werktags. Sie erreichen uns Montag bis Samstag von 8 bis 22 Uhr." },
  ],
  cta: {
    title: "Fragen Sie jetzt an",
    text: "Schreiben Sie uns kurz: Was soll sauber werden? Wie viele Fenster oder Raffstore sind es? Wo in Rottweil? Ein Foto hilft uns sehr.",
  },
  updatedAt: "2026-12-27",
};
