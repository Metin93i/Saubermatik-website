import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";
import { REGEL_ZUSATZ } from "./raeumregeln";

export const burladingen: CityContent = {
  slug: "burladingen",
  path: "/standorte/burladingen",
  line: "Kernstadt und neun Stadtteile.",
  meta: {
    title: "Gebäudereinigung Burladingen: Büro, Treppenhaus, Fenster",
    absoluteTitle: true,
    description:
      "Gebäudereinigung in Burladingen und neun Stadtteilen: Büro, Praxis, Treppenhaus, Fenster und Gartenpflege. Betrieb aus Meßstetten, Angebot kostenlos.",
  },
  crumb: "Burladingen",
  h1: "Gebäudereinigung in Burladingen",
  lead:
    "Saubermatik Reinigungsservice reinigt in Burladingen und den neun Stadtteilen Büros, Praxen und Treppenhäuser nach festem Plan. Dazu kommen Fenster, Grundreinigung und Gartenpflege. Unser Sitz ist in Meßstetten.",
  bild: { karte: "burladingen" },
  bewertung: true,
  facts: [
    { term: "Wo", text: "Kernstadt und neun Stadtteile" },
    { term: "Regelmäßig", text: "Büro, Praxis, Treppenhaus und Garten" },
    { term: "Einzeln", text: "Fenster, Raffstore, Grundreinigung und Entrümpelung" },
    { term: "Betrieb", text: "Aus dem Zollernalbkreis, Sitz in Meßstetten" },
  ],
  sections: [
    {
      id: "betriebe",
      title: "Für Betriebe, Läden und Praxen",
      blocks: [
        {
          kind: "text",
          text: "In Burladingen reinigen wir Büros, Verkaufsräume und Praxen regelmäßig. Wie oft wir kommen, richtet sich nach Ihrem Betrieb. Bei kleinen Büros reicht oft ein Termin in der Woche. Sanitärräume, die täglich benutzt werden, brauchen mehr.",
        },
        {
          kind: "links",
          items: [
            { href: "/zielgruppen/buero-gewerbe", title: "Büroreinigung", line: "Auch für kleine Büros und Werkstattbüros." },
            { href: "/zielgruppen/praxen-gesundheitswesen", title: "Praxisreinigung", line: "Nach dem Hygieneplan Ihrer Praxis." },
            { href: "/leistungen/treppenhausreinigung", title: "Treppenhaus", line: "Für Vermieter und Eigentümergemeinschaften." },
          ],
        },
      ],
    },
    {
      id: "leer",
      title: "Das Haus steht leer? Die Pflichten bleiben",
      blocks: [
        {
          kind: "text",
          text: [
            "In Burladingen gilt die Räumpflicht für Gehwege auch vor leeren Häusern und vor unbebauten Grundstücken. Darauf weist das Ordnungsamt hin. Auch Hecken und Rasen wachsen weiter, wenn niemand im Haus wohnt.",
            "Sie haben ein Haus geerbt oder wohnen weit weg? Dann können Sie Arbeit abgeben:",
          ],
        },
        {
          kind: "links",
          items: [
            { href: "/leistungen/hausmeisterservice", title: "Nach dem Haus sehen", line: "Kontrollgang, Mülltonnen und Meldung von Schäden." },
            { href: "/leistungen/gruenanlagenpflege", title: "Garten in Ordnung halten", line: "Rasen mähen, Hecke schneiden, Laub entfernen." },
            { href: "/leistungen/entruempelung", title: "Haus räumen", line: "Entrümpelung vor Verkauf oder Vermietung, besenrein übergeben." },
          ],
        },
        {
          kind: "quellen",
          stand: "Januar 2027",
          items: [
            {
              href: "https://www.burladingen.de/unsere-stadt/ortschaften/melchingen/495/das-ordnungsamt-informiert-schneeraeumen-streuen-und-anderes",
              title: "Stadt Burladingen: Das Ordnungsamt informiert",
            },
          ],
          zusatz: REGEL_ZUSATZ,
        },
      ],
    },
    {
      id: "stadtteile",
      title: "Neun Stadtteile auf 123 Quadratkilometern",
      blocks: [
        {
          kind: "text",
          text: [
            "Wir kommen in die Kernstadt und nach Gauselfingen, Hausen, Hörschwag, Killer, Melchingen, Ringingen, Salmendingen, Starzeln und Stetten.",
            "Die Wege zwischen den Stadtteilen sind lang. Haben Sie mehrere Häuser oder mehrere Arbeiten, legen wir sie am besten auf einen Tag. Das gilt auch für Nachbarn, die gemeinsam Fenster putzen lassen möchten.",
          ],
        },
        {
          kind: "quellen",
          stand: "Januar 2027",
          items: [{ href: "https://www.burladingen.de/unsere-stadt/stadt-burladingen/zahlen-daten", title: "Stadt Burladingen: Zahlen und Daten" }],
        },
      ],
    },
    leistungenIn("Burladingen"),
  ],
  faq: [
    {
      question: "Kommen Sie auch für ein einzelnes Wohnhaus nach Burladingen?",
      answer: "Ja, zum Beispiel für Fenster, Raffstore, Garten oder eine Grundreinigung. Schicken Sie uns gern ein Foto.",
    },
    {
      question: "Bis wann muss der Gehweg in Burladingen geräumt sein?",
      answer: "Werktags ab 7 Uhr und an Sonn- und Feiertagen ab 8 Uhr muss er frei sein. So schreibt es das Ordnungsamt der Stadt.",
    },
    {
      question: "Wie schnell bekomme ich ein Angebot?",
      answer: "Auf Ihre Anfrage antworten wir in der Regel innerhalb eines Werktags. Das Angebot schreiben wir nach der Besichtigung.",
    },
  ],
  related: {
    items: [
      { href: "/standorte/hechingen", title: "Gebäudereinigung in Hechingen", line: "Die Nachbarstadt im Tal der Starzel." },
      { href: "/standorte/albstadt", title: "Gebäudereinigung in Albstadt", line: "Der Weg zu Ihnen führt hier vorbei." },
      { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Plan, Ablauf und Kosten der regelmäßigen Reinigung." },
    ],
  },
  cta: { title: "Worum geht es in Burladingen?", text: "Nennen Sie uns Stadtteil und Aufgabe. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2027-01-01",
};
