import type { Objektart } from "@/lib/anfrage/felder";

type Audience = {
  slug: string;
  href: `/zielgruppen/${string}`;
  title: string;
  line: string;
  /** Diese Gebäudeart ist im Formular schon ausgewählt, wenn jemand von der Branchenseite kommt. */
  objekt: Objektart;
};

/** Für wen wir arbeiten. Eine Quelle für Startseite, Branchenseite, Formular und Links. */
export const AUDIENCES = [
  {
    slug: "hausverwaltungen",
    href: "/zielgruppen/hausverwaltungen",
    title: "Hausverwaltungen und WEG",
    line: "Treppenhaus, Hausmeisterservice, Außenanlagen und Winterdienst von einem Betrieb.",
    objekt: "wohnanlage",
  },
  {
    slug: "buero-gewerbe",
    href: "/zielgruppen/buero-gewerbe",
    title: "Büro und Gewerbe",
    line: "Regelmäßige Reinigung in Randzeiten. Glas und Grundreinigung bei Bedarf dazu.",
    objekt: "buero",
  },
  {
    slug: "praxen-gesundheitswesen",
    href: "/zielgruppen/praxen-gesundheitswesen",
    title: "Praxen und Gesundheitswesen",
    line: "Reinigung nach Ihrem Hygieneplan, in der Regel außerhalb der Sprechzeiten.",
    objekt: "praxis",
  },
  {
    slug: "privathaushalte",
    href: "/zielgruppen/privathaushalte",
    title: "Privathaushalte",
    line: "Fenster, Raffstores, Grundreinigung und Entrümpelung für Haus und Wohnung.",
    objekt: "privat",
  },
] as const satisfies readonly Audience[];
