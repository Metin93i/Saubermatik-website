import type { CityContent } from "@/content/types";

export const rottweil: CityContent = {
  slug: "rottweil",
  path: "/standorte/rottweil",
  line: "Raffstore, Fenster, Büros und Praxen.",
  meta: {
    title: "Gebäudereinigung Rottweil: Büro, Fenster, Raffstore | Saubermatik",
    absoluteTitle: true,
    description:
      "Fenster, Raffstore, Büros und Praxen in Rottweil reinigen lassen. Der Inhaber kommt selbst. Kostenlose Besichtigung. Telefon 0151 29860059.",
  },
  crumb: "Rottweil",
  h1: "Reinigung in Rottweil: Fenster, Raffstore und Büros",
  lead:
    "Sie suchen jemanden, der in Rottweil gründlich reinigt? Saubermatik kommt aus Meßstetten zu Ihnen. Sie sprechen direkt mit dem Inhaber Metin Altinsoy. Er schaut sich alles an und arbeitet selbst mit.",
  bild: { photo: "raffstoreEinsatz" },
  direkt: true,
  sections: [
    {
      id: "raffstore",
      title: "Raffstore reinigen in Rottweil",
      blocks: [
        {
          kind: "text",
          text: [
            "[Raffstore](/leistungen/raffstore-lamellenreinigung) sind die Außenjalousien aus Metall vor Ihren Fenstern. Sie sind unsere Spezialität. Wir reinigen die Lamellen mit weichen Bürsten und reinem Wasser. Wir arbeiten ohne Hochdruck. Vorher prüfen wir, ob Schäden zu sehen sind.",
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
    { question: "Wer kommt zu mir?", answer: "Metin Altinsoy arbeitet selbst mit. Fällt er länger aus, gilt die Lösung, die wir vorher mit Ihnen vereinbart haben." },
    { question: "Wie schnell bekomme ich Antwort?", answer: "Meist innerhalb eines Werktags. Sie erreichen uns Montag bis Samstag von 8 bis 22 Uhr." },
  ],
  cta: {
    title: "Fragen Sie jetzt an",
    text: "Schreiben Sie uns kurz: Was soll sauber werden? Wie viele Fenster oder Raffstore sind es? Wo in Rottweil? Ein Foto hilft uns sehr.",
  },
  updatedAt: "2026-12-27",
};
