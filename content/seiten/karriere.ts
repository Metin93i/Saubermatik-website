import type { Abschnitt } from "@/content/types";

export const KARRIERE = {
  path: "/karriere",
  meta: {
    title: "Karriere: Arbeiten in der Gebäudereinigung",
    description:
      "Arbeiten bei Saubermatik in Meßstetten auf der Schwäbischen Alb: Reinigung, Glas, Außenanlagen. Eine Initiativbewerbung ist jederzeit möglich.",
  },
  crumb: "Karriere",
  h1: "Bei uns arbeiten",
  lead: "Saubermatik schreibt zurzeit keine festen Stellen aus. Eine Initiativbewerbung ist jederzeit möglich. Dafür brauchen Sie keine Mappe, ein paar Sätze und eine Telefonnummer reichen.",
  updatedAt: "2026-12-23",
} as const;

export const KARRIERE_ABSCHNITTE: readonly Abschnitt[] = [
  {
    id: "arbeit",
    title: "Worum es bei der Arbeit geht",
    blocks: [
      {
        kind: "angaben",
        items: [
          { term: "Innen", text: "Treppenhäuser, Büros und Praxen reinigen. Mal regelmäßig, mal gründlich nach Umbau oder Auszug." },
          { term: "Glas und Fassade", text: "Fenster, Raffstores und Fassaden reinigen, oft mit der Teleskopstange und viel Geduld." },
          { term: "Außen", text: "Rasen, Hecken und Wege pflegen. Im Winter räumen und streuen." },
          { term: "Wo", text: "Rund um Meßstetten, im Zollernalbkreis und in den Städten in der Nachbarschaft." },
        ],
      },
    ],
  },
  {
    id: "wichtig",
    title: "Was uns wichtig ist",
    blocks: [
      {
        kind: "liste",
        items: [
          "Sie arbeiten sorgfältig, auch wenn niemand zusieht.",
          "Sie halten Absprachen ein und sagen früh Bescheid, wenn etwas nicht klappt.",
          "Sie gehen respektvoll mit den Menschen im Gebäude und mit ihren Sachen um.",
        ],
      },
    ],
  },
];
