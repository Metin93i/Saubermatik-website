import { SERVICE_CONTENT } from "@/content/leistungen";
import type { Ansicht, Block, PageContent } from "@/content/types";
import { servicesInGroup, type ServiceGroup, type ServiceSlug } from "@/lib/config/services";

/** Dasselbe Bild wie im Kopf der Leistungsseite. */
function bildVon(slug: ServiceSlug): Ansicht | undefined {
  const { bild } = SERVICE_CONTENT[slug];
  return bild && !("karte" in bild) ? bild : undefined;
}

function group(id: ServiceGroup): Block {
  return {
    kind: "links",
    items: servicesInGroup(id).map((s) => ({ href: `/leistungen/${s.slug}`, title: s.title, line: `${s.line}.`, bild: bildVon(s.slug) })),
  };
}

export const LEISTUNGEN: PageContent = {
  path: "/leistungen",
  meta: {
    title: "Gebäudereinigung: Alle Leistungen im Überblick",
    description:
      "Büro, Praxis, Treppenhaus, Fenster, Fassade, Garten und Hausmeister: zehn Leistungen von einem Betrieb. Besichtigung und Angebot sind kostenlos.",
  },
  crumb: "Leistungen",
  h1: "Reinigung innen, außen und rund ums Haus",
  lead:
    "Saubermatik Reinigungsservice reinigt und betreut Gebäude im Zollernalbkreis, in Rottweil und Umgebung. Sie können eine einzelne Leistung wählen oder mehrere verbinden. Besichtigung und Angebot sind kostenlos.",
  bild: { modell: "haus" },
  fotos: ["glasfassade", "raffstoreEinsatz", "gruenpflege"],
  sections: [
    { id: "innen", title: "Innenräume", blocks: [group("innen")] },
    { id: "glas", title: "Glas und Fassade", blocks: [group("glas")] },
    { id: "objekt", title: "Rund ums Objekt", blocks: [group("objekt")] },
    {
      id: "gebaeude",
      title: "Was passt zu Ihrem Gebäude?",
      blocks: [
        {
          kind: "tabelle",
          caption: "Welche Leistungen zu welchem Gebäude passen",
          head: ["Gebäude", "Das wird oft zusammen gebraucht"],
          rows: [
            ["[Büro und Kanzlei](/zielgruppen/buero-gewerbe)", "Unterhaltsreinigung, Fenster, Raffstore"],
            ["[Arztpraxis](/zielgruppen/praxen-gesundheitswesen)", "Reinigung nach Hygieneplan, Fenster, Grundreinigung"],
            ["[Mehrfamilienhaus](/zielgruppen/hausverwaltungen)", "Treppenhaus, Hausmeisterservice, Grünpflege"],
            ["Laden und Ausstellung", "Schaufenster, Böden, Eingang"],
            ["Halle und Werkstatt", "Fassade, Fenster, Grundreinigung"],
            ["[Privathaus](/zielgruppen/privathaushalte)", "Fenster, Garten, Raffstore, Grundreinigung, Entrümpelung"],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Kann ich mehrere Leistungen verbinden?",
      answer: "Ja. Auf Wunsch weisen wir im Angebot jede Leistung einzeln aus. So können Sie später leicht etwas dazunehmen oder streichen.",
    },
    {
      question: "Übernehmen Sie auch einmalige Aufträge?",
      answer: "Ja, zum Beispiel Raffstore, Glas, Fassade, Grundreinigung oder Entrümpelung.",
    },
    {
      question: "Meine Aufgabe steht nicht in der Liste. Was jetzt?",
      answer: "Beschreiben Sie uns kurz, worum es geht. Wir sagen Ihnen, ob wir es übernehmen können.",
    },
    {
      question: "Was kostet eine Besichtigung?",
      answer: "Nichts. Besichtigung und Angebot sind kostenlos und unverbindlich.",
    },
  ],
  cta: { title: "Was sollen wir für Sie reinigen?", photo: "glasStange" },
  updatedAt: "2027-01-02",
};
