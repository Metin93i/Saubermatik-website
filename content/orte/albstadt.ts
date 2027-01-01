import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";
import { RAEUMREGELN, REGELN_STAND } from "./raeumregeln";

export const albstadt: CityContent = {
  slug: "albstadt",
  path: "/standorte/albstadt",
  line: "Alle neun Stadtteile, gleich neben Meßstetten.",
  meta: {
    title: "Gebäudereinigung Albstadt: Büro, Praxis, Treppenhaus",
    absoluteTitle: true,
    description:
      "Gebäudereinigung in Albstadt: Büro, Praxis, Treppenhaus, Fenster und Raffstore. Betrieb aus dem Nachbarort Meßstetten. Telefon 0151 29860059.",
  },
  crumb: "Albstadt",
  h1: "Gebäudereinigung in Albstadt",
  lead:
    "Saubermatik Reinigungsservice übernimmt in Albstadt die Gebäudereinigung: Büros, Praxen, Treppenhäuser und Fenster. Unser Sitz ist im Nachbarort Meßstetten, der Weg ist also kurz. Besichtigung und Angebot sind kostenlos.",
  bild: { photo: "raffstoreBuero" },
  direkt: true,
  sections: [
    {
      id: "was",
      title: "Was wir in Albstadt reinigen",
      layout: "breit",
      blocks: [
        {
          kind: "bereiche",
          photo: "glasStange",
          position: "50% 40%",
          items: [
            { title: "Büroreinigung in Albstadt", text: "In Albstadt reinigen wir [Büros und Läden](/zielgruppen/buero-gewerbe) regelmäßig nach einem festen Plan, meist früh morgens oder nach Feierabend. In [Praxen](/zielgruppen/praxen-gesundheitswesen) gilt Ihr Hygieneplan. Was wir übernehmen und was bei Ihrem Team bleibt, schreiben wir vorher auf." },
            { title: "Treppenhausreinigung in Albstadt", text: "Für [Hausverwaltungen](/zielgruppen/hausverwaltungen), Vermieter und Eigentümergemeinschaften reinigen wir an festen Tagen Eingang, Stufen, Geländer und Podeste. Soll die Firma die Kehrwoche ablösen? Was dabei gilt, steht im [Ratgeber zur Kehrwoche](/wissen/kehrwoche)." },
            { title: "Fensterreinigung in Albstadt", text: "Wir putzen [Fenster](/leistungen/fenster-glasreinigung) an Wohnhäusern, Büros und Läden, auf Wunsch mit Rahmen. An vielen Gebäuden arbeiten wir vom Boden aus mit einer langen Stange und reinem Wasser." },
            { title: "Raffstore", text: "[Raffstore](/leistungen/raffstore-lamellenreinigung) und andere Außenjalousien reinigen wir mit weichen Bürsten, ohne Hochdruck. Vorher schauen wir nach sichtbaren Schäden." },
            { title: "Alle neun Stadtteile", text: "Wir kommen nach Burgfelden, Ebingen, Laufen, Lautlingen, Margrethausen, Onstmettingen, Pfeffingen, Tailfingen und Truchtelfingen. Lautlingen, Laufen und Ebingen liegen direkt neben Meßstetten." },
          ],
        },
      ],
    },
    {
      id: "splitt",
      title: "Im Winter kommt der Splitt ins Haus",
      blocks: [
        {
          kind: "text",
          text: "Auf Gehwegen in Albstadt wird mit Splitt, Sand oder Granulat gestreut. Salz ist laut Stadt nur ausnahmsweise erlaubt. Der Splitt kommt an den Schuhen ins Treppenhaus und ins Büro und zerkratzt dort den Boden. So beugen Sie vor:",
        },
        {
          kind: "liste",
          items: [
            "Eine große Matte im Eingang, die wir bei jedem Termin saugen",
            "In den Wintermonaten öfter kehren und wischen",
            "Im Frühjahr einmal gründlich reinigen, auch Kellertreppe und Ecken",
          ],
        },
        { kind: "quellen", stand: REGELN_STAND, items: [RAEUMREGELN.albstadt.quelle] },
      ],
    },
    leistungenIn("Albstadt"),
  ],
  faq: [
    { question: "Wie bekomme ich schnell einen Preis?", answer: "Schicken Sie ein Foto per WhatsApp. Schreiben Sie dazu, wie viele Fenster, Raffstore oder Stockwerke es sind." },
    { question: "Übernehmen Sie in Albstadt auch Hausmeister und Garten?", answer: "Ja. Mülltonnen, Kontrollgänge, Rasen und Hecken lassen sich mit der Reinigung verbinden. Sie bekommen dafür ein gemeinsames Angebot." },
    { question: "Kommen Sie auch zu Privatleuten?", answer: "Ja, zum Beispiel für Fenster, Garten, Raffstore oder eine Grundreinigung beim Umzug. Alles dazu steht auf der Seite [Privathaushalte](/zielgruppen/privathaushalte)." },
  ],
  cta: {
    title: "Was sollen wir in Albstadt reinigen?",
    text: "Rufen Sie an oder schicken Sie ein Foto. Besichtigung und Angebot sind kostenlos und unverbindlich.",
  },
  updatedAt: "2027-01-01",
};
