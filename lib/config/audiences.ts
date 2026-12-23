/** Für wen wir arbeiten. Eine Quelle für Startseite, Branchenseite und Links. */
export const AUDIENCES = [
  {
    slug: "hausverwaltungen",
    href: "/zielgruppen/hausverwaltungen",
    title: "Hausverwaltungen und WEG",
    line: "Treppenhaus, Hausmeisterservice, Außenanlagen und Winterdienst von einem Betrieb.",
  },
  {
    slug: "buero-gewerbe",
    href: "/zielgruppen/buero-gewerbe",
    title: "Büro und Gewerbe",
    line: "Regelmäßige Reinigung in Randzeiten. Glas und Grundreinigung bei Bedarf dazu.",
  },
  {
    slug: "praxen-gesundheitswesen",
    href: "/zielgruppen/praxen-gesundheitswesen",
    title: "Praxen und Gesundheitswesen",
    line: "Reinigung nach Ihrem Hygieneplan, in der Regel außerhalb der Sprechzeiten.",
  },
  {
    slug: "privathaushalte",
    href: "/leistungen/raffstore-lamellenreinigung",
    title: "Privathaushalte",
    line: "Raffstores, Fenster und Entrümpelung an Ihrem Haus.",
  },
] as const;
