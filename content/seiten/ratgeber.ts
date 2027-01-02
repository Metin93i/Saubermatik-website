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
      "Was kostet eine Büroreinigung? Wer putzt in der Kehrwoche? Zehn Ratgeber zu Kosten, Angeboten, Mietshaus, Neubau und Fenstern. Mit Rechenbeispielen und Quellen.",
  },
  crumb: "Ratgeber",
  h1: "Ratgeber",
  lead:
    "Saubermatik Reinigungsservice beantwortet hier Fragen, die vor einem Auftrag wichtig sind. Kurz, verständlich und mit Quellen. Sie erfahren auch, was Sie selbst machen können und wann eine Firma sinnvoll ist.",
  sections: [
    {
      id: "kosten",
      title: "Kosten und Angebote",
      blocks: [liste(["kosten-bueroreinigung", "kosten-treppenhausreinigung", "reinigungsangebote-vergleichen", "reinigungsfirma-wechseln"])],
    },
    { id: "haus", title: "Rechte und Pflichten im Haus", blocks: [liste(["kehrwoche", "raeum-und-streupflicht"])] },
    { id: "bauen", title: "Neubau, Umbau und Grundreinigung", blocks: [liste(["bauendreinigung", "unterhaltsreinigung-oder-grundreinigung"])] },
    { id: "aussen", title: "Glas und Sonnenschutz", blocks: [liste(["reinwasser-verfahren", "raffstore-reinigen"])] },
  ],
  cta: { title: "Ihre Frage war nicht dabei?", text: "Rufen Sie an oder schreiben Sie uns. Wir antworten in der Regel innerhalb eines Werktags." },
  updatedAt: "2027-01-01",
};
