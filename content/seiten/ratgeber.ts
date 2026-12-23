import type { Block, PageContent } from "@/content/types";
import { GUIDES } from "@/content/ratgeber";

function liste(slugs: readonly string[]): Block {
  return {
    kind: "links",
    items: slugs.map((slug) => {
      const g = GUIDES.find((x) => x.slug === slug);
      if (!g) throw new Error(`Ratgeber fehlt: ${slug}`);
      return { href: g.path, title: g.crumb, line: g.line };
    }),
  };
}

export const RATGEBER: PageContent = {
  path: "/wissen",
  meta: {
    title: "Ratgeber zur Gebäudereinigung",
    description:
      "Antworten rund um Reinigung: Raffstore pflegen, Reinwasser, Kosten im Treppenhaus, Angebote vergleichen und Räumzeiten in der Region. Mit Quellen.",
  },
  crumb: "Ratgeber",
  h1: "Ratgeber",
  lead:
    "Hier beantworten wir Fragen, die vor einem Auftrag wichtig sind. Kurz, verständlich und mit Quellen. Sie erfahren auch, was Sie selbst machen können und wann eine Firma sinnvoll ist.",
  sections: [
    { id: "aussen", title: "Glas und Sonnenschutz", blocks: [liste(["raffstore-reinigen", "reinwasser-verfahren"])] },
    {
      id: "kosten",
      title: "Kosten und Angebote",
      blocks: [liste(["kosten-treppenhausreinigung", "reinigungsangebote-vergleichen", "unterhaltsreinigung-oder-grundreinigung"])],
    },
    { id: "winter", title: "Rechte und Pflichten", blocks: [liste(["raeum-und-streupflicht"])] },
  ],
  cta: { title: "Ihre Frage war nicht dabei?", text: "Rufen Sie an oder schreiben Sie uns. Wir antworten in der Regel innerhalb eines Werktags." },
  updatedAt: "2026-12-23",
};
