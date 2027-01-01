import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";
import { REGEL_ZUSATZ } from "./raeumregeln";

export const balingen: CityContent = {
  slug: "balingen",
  path: "/standorte/balingen",
  line: "Kernstadt und zwölf Stadtteile.",
  meta: {
    title: "Gebäudereinigung Balingen: Büro, Praxis, Treppenhaus",
    absoluteTitle: true,
    description:
      "Gebäudereinigung in Balingen und zwölf Stadtteilen: Büro, Praxis, Treppenhaus, Fenster und Raffstore. Kostenlose Besichtigung. Telefon 0151 29860059.",
  },
  crumb: "Balingen",
  h1: "Gebäudereinigung in Balingen",
  lead:
    "Saubermatik Reinigungsservice aus Meßstetten ist Ihre Reinigungsfirma für Balingen. Wir übernehmen die Gebäudereinigung in Büros, Praxen und Treppenhäusern nach festem Plan und reinigen Fenster und Raffstore.",
  bild: { photo: "glasStange" },
  direkt: true,
  sections: [
    {
      id: "was",
      title: "Was wir in Balingen reinigen",
      layout: "breit",
      blocks: [
        {
          kind: "bereiche",
          photo: "glasfassade",
          position: "50% 30%",
          items: [
            { title: "Büroreinigung in Balingen", text: "Für Ihr [Büro](/zielgruppen/buero-gewerbe) oder Ihre [Praxis](/zielgruppen/praxen-gesundheitswesen) legen wir gemeinsam fest, welche Räume wie oft gereinigt werden. Das steht in einer schriftlichen Liste. So wissen beide Seiten, was zur [Unterhaltsreinigung](/leistungen/unterhaltsreinigung) gehört. In Praxen richten wir uns nach Ihrem Hygieneplan." },
            { title: "Treppenhausreinigung in Balingen", text: "Wir reinigen Eingänge, Stufen und Geländer in Balinger Wohnhäusern an festen Tagen. Auf Wunsch halten wir fest, was wann erledigt wurde. Mehr dazu steht auf der Seite für [Hausverwaltungen](/zielgruppen/hausverwaltungen)." },
            { title: "Fensterreinigung in Balingen", text: "[Fenster](/leistungen/fenster-glasreinigung) reinigen wir innen und außen, auf Wunsch mit Rahmen. Wir kommen zu Firmen und zu [Privatleuten](/zielgruppen/privathaushalte)." },
            { title: "Raffstore", text: "[Raffstore](/leistungen/raffstore-lamellenreinigung) sind die Außenjalousien aus Metall. Wir reinigen die Lamellen mit weichen Bürsten und reinem Wasser, auch am Privathaus." },
          ],
        },
      ],
    },
    {
      id: "gehweg",
      title: "Auch der Gehweg will sauber sein",
      blocks: [
        {
          kind: "text",
          text: "In Balingen müssen Anlieger den Gehweg vor ihrem Grundstück reinigen. Laut Satzung der Stadt geht es vor allem um Schmutz, Unrat, Unkraut und Laub. Wir können ihn am selben Termin reinigen wie das [Treppenhaus](/leistungen/treppenhausreinigung).",
        },
        {
          kind: "quellen",
          stand: "Januar 2027",
          items: [
            {
              href: "https://www.balingen.de/site/Balingen-2020/get/documents_E1719002241/balingen/Balingen_Objekte/Stadtrecht/Internet-1-2-Streupflichtsatzung.pdf",
              title: "Stadt Balingen: Streupflicht-Satzung (PDF)",
            },
          ],
          zusatz: REGEL_ZUSATZ,
        },
      ],
    },
    {
      id: "stadtteile",
      title: "Von Ostdorf bis Zillhausen",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir kommen in die Kernstadt und in alle zwölf Stadtteile: Dürrwangen, Endingen, Engstlatt, Erzingen, Frommern, Heselwangen, Ostdorf, Roßwangen, Stockenhausen, Streichen, Weilstetten und Zillhausen.",
            "Zwischen dem tiefsten Punkt bei Ostdorf und dem Hörnle liegen rund 490 Höhenmeter. Oben beginnt das Frühjahr später als unten. Bei der [Gartenpflege](/leistungen/gruenanlagenpflege) planen wir Rasen und Hecken deshalb für jede Adresse einzeln.",
          ],
        },
        {
          kind: "quellen",
          stand: "Januar 2027",
          items: [{ href: "https://www.balingen.de/unsere-stadt/Stadtportrait/Zahlen+und+Fakten", title: "Stadt Balingen: Zahlen, Fakten und Wetter" }],
        },
      ],
    },
    leistungenIn("Balingen"),
  ],
  faq: [
    { question: "Was kostet Treppenhausreinigung in Balingen?", answer: "Das hängt von Stockwerken, Fläche und Häufigkeit ab. Sie kennen den Preis, bevor wir anfangen." },
    { question: "Können Sie einen anderen Reinigungsdienst ablösen?", answer: "Ja. Nennen Sie uns das Ende Ihres jetzigen Vertrags. Wir planen den Start passend dazu. Alle Schritte stehen im Ratgeber [Reinigungsfirma wechseln](/wissen/reinigungsfirma-wechseln)." },
    { question: "Was passiert bei Urlaub oder Krankheit?", answer: "Das regeln wir vor dem Start schriftlich mit Ihnen." },
  ],
  cta: {
    title: "Besichtigung in Balingen vereinbaren",
    text: "Rufen Sie an oder schreiben Sie kurz, um welches Gebäude es geht. Besichtigung und Angebot sind kostenlos und unverbindlich.",
  },
  updatedAt: "2027-01-01",
};
