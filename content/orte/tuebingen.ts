import { leistungenIn } from "@/content/gebiet";
import type { CityContent } from "@/content/types";
import { REGELN_STAND } from "./raeumregeln";

export const tuebingen: CityContent = {
  slug: "tuebingen",
  path: "/standorte/tuebingen",
  line: "Kernstadt und acht Stadtteile, auch regelmäßig.",
  meta: {
    title: "Gebäudereinigung Tübingen: Praxis und Kanzlei",
    description:
      "Gebäudereinigung in Tübingen: Büro, Praxis und Treppenhaus auch jede Woche, dazu Glas und Raffstore. Betrieb aus Meßstetten, Angebot kostenlos.",
  },
  crumb: "Tübingen",
  h1: "Gebäudereinigung in Tübingen",
  lead:
    "Saubermatik Reinigungsservice reinigt in Tübingen Büros, Praxen, Kanzleien und Treppenhäuser, auch jede Woche. Dazu kommen Fenster, Fassaden und Grundreinigung, in der Kernstadt und in allen acht Stadtteilen.",
  bild: { karte: "tuebingen" },
  bewertung: true,
  facts: [
    { term: "Wo", text: "Kernstadt und acht Stadtteile" },
    { term: "Regelmäßig", text: "Büro, Praxis, Kanzlei und Treppenhaus" },
    { term: "Einzeln", text: "Glas, Raffstore, Fassade und Grundreinigung" },
    { term: "Betrieb", text: "Aus der Region, Sitz in Meßstetten" },
  ],
  sections: [
    {
      id: "innenstadt",
      title: "Reinigung in der Altstadt und in den Stadtteilen",
      blocks: [
        {
          kind: "text",
          text: "In der Altstadt sind die Gassen eng und Parkplätze knapp. Sagen Sie uns bei der Besichtigung, wo wir halten können und wo es einen Wasseranschluss gibt. Dann klappt auch die Glasreinigung ohne Umwege.",
        },
        {
          kind: "links",
          items: [
            { href: "/zielgruppen/buero-gewerbe", title: "Büroreinigung", line: "Auch für Kanzleien, in der Regel vor oder nach der Arbeitszeit." },
            { href: "/zielgruppen/praxen-gesundheitswesen", title: "Praxisreinigung", line: "Nach Ihrem Hygieneplan, in der Regel außerhalb der Sprechzeiten." },
            { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstores und Lamellen", line: "Am Bürogebäude und am Privathaus." },
          ],
        },
      ],
    },
    leistungenIn("Tübingen"),
    {
      id: "gehweg",
      title: "Der Gehweg muss jede Woche gereinigt werden",
      blocks: [
        {
          kind: "text",
          text: [
            "In Tübingen müssen Anlieger Schmutz, Unrat und Laub vom Gehweg entfernen. Das gilt nach Bedarf, mindestens aber einmal pro Woche. So steht es in der Satzung der Stadt.",
            "Die Arbeit können Sie abgeben. Kommen wir jede Woche ins Treppenhaus, reinigen wir den Gehweg auf Wunsch gleich mit. Dann ist der Weg bis zur Wohnungstür an einem Termin sauber.",
          ],
        },
        {
          kind: "links",
          items: [
            { href: "/leistungen/treppenhausreinigung", title: "Treppenhausreinigung", line: "Auch als Ersatz für die Kehrwoche." },
            { href: "/zielgruppen/hausverwaltungen", title: "Für Hausverwaltungen und WEG", line: "Treppenhaus, Hausmeisterservice und Grünpflege von einem Betrieb." },
          ],
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [{ href: "https://www.tuebingen.de/verwaltung/uploads/streupflichtsatzung.pdf", title: "Stadt Tübingen: Streupflichtsatzung" }],
        },
      ],
    },
    {
      id: "fassade",
      title: "Fassade und Glas in Tübingen",
      blocks: [
        {
          kind: "text",
          text: "In Tübingen reinigen wir Glasflächen und kleinere Fassaden. Auf Putz wachsen an schattigen Seiten gern Algen. Wir sehen uns die Wand an und testen zuerst an einer kleinen Stelle. Erst danach machen wir ein Angebot. Mehr dazu steht unter [Fassadenreinigung](/leistungen/fassadenreinigung).",
        },
      ],
    },
    {
      id: "tonnen",
      title: "Mülltonnen: Im Wohngebiet schon am Vorabend",
      blocks: [
        {
          kind: "text",
          text: "Im Landkreis Tübingen müssen Tonnen am Abfuhrtag bis 6 Uhr am Straßenrand stehen. In reinen Wohngebieten müssen rollbare Tonnen schon am Werktag vorher bis 20 Uhr draußen sein. Im [Hausmeisterservice](/leistungen/hausmeisterservice) planen wir das ein.",
        },
        {
          kind: "quellen",
          stand: REGELN_STAND,
          items: [
            {
              href: "https://www.abfall-kreis-tuebingen.de/services/abfuhrtermine/hinweise-zur-bereitstellung-ihrer-abfaelle/",
              title: "Abfallwirtschaft Landkreis Tübingen: Bereitstellung der Abfälle",
            },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Kommen Sie nach Tübingen auch für regelmäßige Reinigung?",
      answer: "Ja. Regelmäßige Reinigung übernehmen wir auch in Tübingen, nicht nur einzelne Aufträge.",
    },
    {
      question: "In welchen Stadtteilen arbeiten Sie?",
      answer: "In der Kernstadt und in Bebenhausen, Bühl, Hagelloch, Hirschau, Kilchberg, Pfrondorf, Unterjesingen und Weilheim.",
    },
    {
      question: "Gelten samstags andere Räumzeiten als unter der Woche?",
      answer: "Ja. In Tübingen muss der Gehweg montags bis freitags bis 7 Uhr frei sein, samstags bis 8 Uhr und an Sonn- und Feiertagen bis 9 Uhr. Andere Städte stehen im [Ratgeber](/wissen/raeum-und-streupflicht).",
    },
  ],
  related: {
    items: [
      { href: "/leistungen/unterhaltsreinigung", title: "Unterhaltsreinigung", line: "Plan, Ablauf und Kosten der regelmäßigen Reinigung." },
      { href: "/wissen/kosten-bueroreinigung", title: "Ratgeber: Was kostet eine Büroreinigung?", line: "Rechenbeispiel mit Marktwerten und Quellen." },
      { href: "/standorte/hechingen", title: "Gebäudereinigung in Hechingen", line: "Zwischen Tübingen und unserem Standort." },
    ],
  },
  cta: { title: "Was sollen wir uns in Tübingen ansehen?", text: "Schreiben Sie uns, um welche Räume es geht. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2027-01-01",
};
