import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";
import { RAEUMREGELN, REGEL_ZUSATZ } from "./raeumregeln";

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
  h1: "Reinigungsfirma in Meßstetten",
  lead:
    "Saubermatik Reinigungsservice ist eine Reinigungsfirma mit Sitz in Meßstetten. Wir übernehmen die Gebäudereinigung für Büros, Praxen und Wohnanlagen und putzen Fenster, auch bei Privatleuten.",
  bild: { photo: "glasStange" },
  direkt: true,
  sections: [
    {
      id: "was",
      title: "Was wir in Meßstetten reinigen",
      layout: "breit",
      blocks: [
        {
          kind: "bereiche",
          photo: "glasfassade",
          position: "50% 30%",
          items: [
            { title: "Büroreinigung in Meßstetten", text: "Wir reinigen [Büros und Gewerbe](/zielgruppen/buero-gewerbe) in Meßstetten regelmäßig nach einem festen Plan. Welche Räume wie oft drankommen, steht in einer schriftlichen Liste. In [Praxen](/zielgruppen/praxen-gesundheitswesen) richten wir uns nach Ihrem Hygieneplan." },
            { title: "Fensterreinigung in Meßstetten", text: "Wir putzen [Fenster](/leistungen/fenster-glasreinigung) an Büros, Läden und Wohnhäusern, auf Wunsch mit Rahmen. Einmalig oder mit festen Terminen. Auch für [Privathaushalte](/zielgruppen/privathaushalte). Schicken Sie uns gern vorab ein Foto per WhatsApp." },
            { title: "Kurze Wege rund um Meßstetten", text: "Unser Büro ist in der Schelmenwasenstraße 11 in Meßstetten. Wir kommen in die Kernstadt und nach Hartheim, Heinstetten, Hossingen, Oberdigisheim, Tieringen und Unterdigisheim. Auch die Nachbarorte sind nah, zum Beispiel [Albstadt](/standorte/albstadt), Nusplingen, Obernheim, Straßberg, Winterlingen und Stetten am kalten Markt." },
          ],
        },
      ],
    },
    {
      id: "gehweg",
      title: "Gehweg sauber halten: Das verlangt die Stadt",
      blocks: [
        {
          kind: "text",
          text: "In Meßstetten müssen Anlieger den Gehweg vor ihrem Grundstück sauber halten. So steht es in der Satzung der Stadt:",
        },
        {
          kind: "liste",
          items: [
            "Schmutz, Unrat, Unkraut und Laub gehören weg, auch rund um Straßenbäume.",
            "Der Kehricht ist sofort zu beseitigen.",
            "Er darf nicht zum Nachbarn und nicht in die Straßenrinne.",
          ],
        },
        {
          kind: "text",
          text: "Sie können diese Arbeit abgeben. Wir übernehmen sie mit dem [Treppenhaus](/leistungen/treppenhausreinigung) oder mit der [Gartenpflege](/leistungen/gruenanlagenpflege).",
        },
        { kind: "quellen", stand: "Januar 2027", items: [RAEUMREGELN.messstetten.quelle], zusatz: REGEL_ZUSATZ },
      ],
    },
    leistungenIn("Meßstetten"),
  ],
  faq: [
    { question: "Reinigen Sie auch kleine Büros?", answer: "Ja. Schreiben Sie uns, wie groß die Fläche ist und wie oft wir kommen sollen." },
    { question: "Putzen Sie auch bei Privatleuten die Fenster?", answer: "Ja, in Meßstetten und in der Umgebung. Auch den Garten pflegen wir, zum Beispiel Rasen und Hecken." },
    { question: "Was kostet das?", answer: "Das hängt von Fläche, Zustand und Häufigkeit ab. Sie kennen den Preis, bevor wir anfangen." },
  ],
  cta: {
    title: "Besichtigung in Meßstetten vereinbaren",
    text: "Rufen Sie an oder schreiben Sie kurz, worum es geht. Besichtigung und Angebot sind kostenlos und unverbindlich.",
  },
  updatedAt: "2027-01-01",
};
