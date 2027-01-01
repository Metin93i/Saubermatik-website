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
  h1: "Wo wir reinigen",
  lead:
    "Saubermatik Reinigungsservice sitzt in Meßstetten und reinigt im Zollernalbkreis, in Rottweil und Umgebung. Regelmäßig kommen wir bis Tuttlingen, Tübingen und Sigmaringen. Für größere Aufträge fahren wir auch weiter.",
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
              "Unterhaltsreinigung in Büro und Praxis, Treppenhausreinigung, Hausmeisterservice und Grünanlagenpflege",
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
          text: "Auf diesen Seiten steht, was wir bei Ihnen übernehmen und was vor Ort gilt, zum Beispiel beim Gehweg.",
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
      id: "nachbarorte",
      title: "Auch in diesen Orten",
      blocks: [
        {
          kind: "text",
          text: "Ihr Ort hat hier keine eigene Seite? Wir kommen trotzdem, zum Beispiel hierher:",
        },
        {
          kind: "angaben",
          items: [
            { term: "Rund um Meßstetten", text: "Nusplingen, Obernheim, Straßberg, Winterlingen, Bitz und Stetten am kalten Markt" },
            { term: "Rund um Balingen und Hechingen", text: "Geislingen, Dotternhausen, Rosenfeld, Haigerloch und Bisingen" },
            { term: "Schömberg bei Balingen", text: "Der Ort liegt zwischen Meßstetten und Rottweil. Auch dort übernehmen wir Büros, Treppenhäuser und Fenster." },
            { term: "Mössingen und Rottenburg", text: "Beide Städte liegen im Landkreis Tübingen. Auch dort übernehmen wir die regelmäßige Reinigung." },
          ],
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
            { href: "/leistungen/fenster-glasreinigung", title: "Fenster und Glas", line: "Auch Glasfronten. Wie wir herankommen, sehen wir bei der Besichtigung." },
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
      { href: "/wissen/kehrwoche", title: "Ratgeber: Kehrwoche", line: "Wer putzen muss und wann eine Firma übernimmt." },
      { href: "/ueber-uns", title: "Über uns", line: "Ein Betrieb aus Meßstetten." },
    ],
  },
  cta: { title: "Wo steht Ihr Gebäude?", text: "Schreiben Sie uns Ort und Aufgabe. Besichtigung und Angebot sind kostenlos und unverbindlich." },
  updatedAt: "2027-01-01",
};
