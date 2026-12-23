import { CITY_CONTENT } from "@/content/orte";
import type { PageContent } from "@/content/types";
import { CITY_PAGES, PROJECT_CITIES, PROJEKT_ABSATZ, REGULAR_CITIES } from "@/lib/config/cities";

/** „A, B und C“ */
const namen = (list: readonly { name: string }[]) => {
  const all = list.map((c) => c.name);
  return `${all.slice(0, -1).join(", ")} und ${all[all.length - 1]}`;
};

export const EINSATZGEBIET: PageContent = {
  path: "/standorte",
  meta: {
    title: "Einsatzgebiet: Zollernalbkreis und Umgebung",
    description:
      "Wo wir reinigen: regelmäßig rund um Meßstetten, von Rottweil und Tuttlingen bis Tübingen und Sigmaringen. Größere Aufträge bis Stuttgart und Bodensee.",
  },
  crumb: "Einsatzgebiet",
  h1: "Gebäudereinigung rund um Meßstetten",
  lead:
    "Unser Betrieb sitzt in Meßstetten auf der Schwäbischen Alb. Regelmäßige Reinigung übernehmen wir im Zollernalbkreis und in der Nachbarschaft, von Rottweil und Tuttlingen bis Tübingen und Sigmaringen. Für größere Aufträge wie Glas, Raffstores oder Fassaden kommen wir auch nach Stuttgart und an den Bodensee.",
  bild: { karte: "messstetten" },
  sections: [
    {
      id: "was-wo",
      title: "Was wir wo übernehmen",
      layout: "breit",
      blocks: [
        {
          kind: "tabelle",
          caption: "Leistungen nach Orten",
          head: ["Art der Arbeit", "Leistungen", "Orte"],
          rows: [
            [
              "Regelmäßige Reinigung",
              "Unterhaltsreinigung, Treppenhaus, Hausmeisterservice, Grünanlagenpflege und Winterdienst",
              `${namen(REGULAR_CITIES)}. Auch die Orte dazwischen.`,
            ],
            [
              "Einzelne Aufträge",
              "Fenster und Glas, Raffstores, Fassaden, Grundreinigung und Entrümpelung",
              `In allen Orten oben. Größere Aufträge auch in ${namen(PROJECT_CITIES)}.`,
            ],
          ],
        },
      ],
    },
    {
      id: "staedte",
      title: "Mehr über diese Städte",
      blocks: [
        {
          kind: "text",
          text: "Jede Stadt hat eigene Regeln, zum Beispiel beim Räumen und Streuen. Auf diesen Seiten steht, was bei Ihnen gilt und was wir übernehmen.",
        },
        {
          kind: "links",
          items: CITY_PAGES.map((c) => ({
            href: `/standorte/${c.slug}`,
            title: c.name,
            line: CITY_CONTENT[c.slug].line,
          })),
        },
      ],
    },
    {
      id: "projekte",
      title: "Weiter weg: größere Aufträge",
      blocks: [
        { kind: "text", text: [PROJEKT_ABSATZ[0], `${PROJEKT_ABSATZ[1]} ${PROJEKT_ABSATZ[2]}`] },
        {
          kind: "links",
          items: [
            { href: "/leistungen/raffstore-lamellenreinigung", title: "Raffstores und Lamellen", line: "Für viele Raffstores an einem Termin lohnt sich die Anfahrt." },
            { href: "/leistungen/fenster-glasreinigung", title: "Fenster und Glas", line: "Auch Glasfronten und schwer erreichbare Flächen." },
            { href: "/leistungen/fassadenreinigung", title: "Fassaden", line: "Schonend und passend zum Material." },
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Mein Ort steht nicht in der Liste. Kommen Sie trotzdem?",
      answer: "Oft ja. Nennen Sie uns den Ort und die Aufgabe. Wir sagen Ihnen, ob es passt.",
    },
    {
      question: "Haben Sie Niederlassungen in den Städten?",
      answer: "Nein. Unser einziger Standort ist Meßstetten. Zur Besichtigung und zur Arbeit kommen wir zu Ihnen.",
    },
    {
      question: "Warum übernehmen Sie in Stuttgart nur größere Aufträge?",
      answer:
        "Regelmäßige Reinigung klappt am besten, wenn der Weg kurz ist. Für einen Termin mit vielen Fenstern oder Raffstores lohnt sich auch eine weitere Anfahrt.",
    },
  ],
  related: {
    items: [
      { href: "/leistungen", title: "Alle Leistungen", line: "Zehn Leistungen für innen, außen und das ganze Jahr." },
      { href: "/wissen/raeum-und-streupflicht", title: "Ratgeber: Räum- und Streupflicht", line: "Zeiten und Regeln in den Städten der Region." },
      { href: "/ueber-uns", title: "Über uns", line: "Ein Betrieb aus Meßstetten, geführt vom Inhaber." },
    ],
  },
  cta: { title: "Wo steht Ihr Gebäude?", text: "Schreiben Sie uns Ort und Aufgabe. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2026-12-23",
};
