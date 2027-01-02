import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";

export const rottweil: CityContent = {
  slug: "rottweil",
  path: "/standorte/rottweil",
  line: "Kernstadt und sechs Ortschaften.",
  meta: {
    title: "Gebäudereinigung Rottweil: Büro, Praxis, Treppenhaus",
    absoluteTitle: true,
    description:
      "Gebäudereinigung in Rottweil: Büros, Praxen, Treppenhäuser, Fenster und Raffstore reinigen lassen. Angebot kostenlos. Telefon 0151 29860059.",
  },
  crumb: "Rottweil",
  h1: "Gebäudereinigung in Rottweil",
  lead:
    "Saubermatik Reinigungsservice ist eine Reinigungsfirma aus Meßstetten. In Rottweil übernehmen wir die Gebäudereinigung für Büros, Praxen und Hausverwaltungen. Fenster, Raffstore und Garten übernehmen wir auch für Privatleute.",
  bild: { photo: "glasfassade", position: "50% 100%" },
  direkt: true,
  sections: [
    {
      id: "was",
      title: "Was wir in Rottweil reinigen",
      layout: "breit",
      blocks: [
        {
          kind: "bereiche",
          photo: "glasStange",
          position: "50% 40%",
          items: [
            { title: "Büroreinigung in Rottweil", text: "Saubermatik Reinigungsservice reinigt Büros und Praxen in Rottweil nach einem festen Plan. Tage und Uhrzeiten sprechen wir mit Ihnen ab. In Praxen richten wir uns nach Ihrem Hygieneplan. Mehr dazu: [Büroreinigung](/zielgruppen/buero-gewerbe) und [Kosten einer Büroreinigung](/wissen/kosten-bueroreinigung)." },
            { title: "Treppenhausreinigung in Rottweil", text: "[Hausverwaltungen](/zielgruppen/hausverwaltungen) und Vermieter bekommen feste Termine und eine schriftliche Liste der Arbeiten. Auf Wunsch schreiben wir auf, was wann erledigt wurde." },
            { title: "Fensterreinigung in Rottweil", text: "Wir reinigen [Fenster](/leistungen/fenster-glasreinigung) innen und außen, auf Wunsch auch die Rahmen. Außen nutzen wir oft eine lange Stange mit Bürste und entmineralisiertem Wasser. So brauchen wir an vielen Gebäuden keine Hebebühne." },
            { title: "Raffstore", text: "[Raffstore](/leistungen/raffstore-lamellenreinigung) sind die Außenjalousien aus Metall vor Ihren Fenstern. Wir reinigen sie mit weichen Bürsten und reinem Wasser, ohne Hochdruck." },
            { title: "Kernstadt und Ortschaften", text: "Wir kommen in die Kernstadt und nach Feckenhausen, Göllsdorf, Hausen, Neufra, Neukirch und Zepfenhan. Zwischen Meßstetten und Rottweil liegt Schömberg. Auch dort reinigen wir." },
          ],
        },
      ],
    },
    {
      id: "altstadt",
      title: "Alte Häuser brauchen die richtigen Mittel",
      blocks: [
        {
          kind: "text",
          text: "Rottweil ist die älteste Stadt in Baden-Württemberg. In der Innenstadt stehen viele alte Häuser. Dort achten wir auf das Material:",
        },
        {
          kind: "angaben",
          items: [
            { term: "Holztreppen", text: "Nur nebelfeucht wischen. Zu viel Wasser schadet dem Holz." },
            { term: "Stufen aus Kalkstein", text: "Keine sauren Reiniger. Säure greift den Stein an." },
            { term: "Fenster mit Sprossen", text: "Von Hand reinigen. Das dauert länger als eine große Scheibe." },
            { term: "Enge Gassen", text: "Wo wir halten können, klären wir vor dem ersten Termin." },
          ],
        },
        {
          kind: "quellen",
          stand: "Januar 2027",
          items: [
            { href: "https://www.rottweil.de/de/Stadt%20B%C3%BCrger/Unsere-Stadt/Ortschaften/Geschichte", title: "Stadt Rottweil: Die älteste Stadt Baden-Württembergs" },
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
            { title: "Nachfragen", text: "Fehlt uns etwas, rufen wir kurz an oder schreiben Ihnen." },
            { title: "Angebot", text: "Sie bekommen ein schriftliches Angebot. Es ist unverbindlich." },
            { title: "Reinigen", text: "Wir vereinbaren einen Termin und reinigen." },
          ],
        },
      ],
    },
  ],
  faq: [
    { question: "Was kostet die Reinigung in Rottweil?", answer: "Das hängt von Größe, Häufigkeit und Höhe ab. Sie kennen den Preis, bevor wir anfangen." },
    { question: "Wie schnell bekomme ich Antwort?", answer: "Meist innerhalb eines Werktags. Sie erreichen uns Montag bis Samstag von 8 bis 22 Uhr." },
    { question: "Haben Sie ein Büro in Rottweil?", answer: "Nein. Unser Sitz ist in Meßstetten. Zum Reinigen kommen wir zu Ihnen." },
  ],
  cta: {
    title: "Fragen Sie jetzt an",
    text: "Schreiben Sie uns kurz: Was soll sauber werden? Wie groß ist es? Wo in Rottweil? Ein Foto hilft uns sehr.",
  },
  updatedAt: "2027-01-02",
};
