import type { Ansicht, PageContent } from "@/content/types";
import { AUDIENCES } from "@/lib/config/audiences";

const BILDER: Record<(typeof AUDIENCES)[number]["slug"], Ansicht> = {
  hausverwaltungen: { scene: "objekt-treppenhaus" },
  "buero-gewerbe": { scene: "objekt-innen" },
  "praxen-gesundheitswesen": { scene: "objekt-praxis" },
  privathaushalte: { scene: "raffstore" },
};

export const BRANCHEN: PageContent = {
  path: "/zielgruppen",
  meta: {
    title: "Gebäudereinigung für Verwaltung, Büro und Praxis",
    description:
      "Für wen Saubermatik arbeitet: Hausverwaltungen und WEG, Büros und Gewerbe, Arztpraxen und Privathaushalte im Zollernalbkreis und in der Nachbarschaft.",
  },
  crumb: "Branchen",
  h1: "Für wen wir arbeiten",
  lead:
    "Ein Wohnhaus braucht etwas anderes als eine Arztpraxis. Im Wohnhaus zählen kurze Wege und klare Kosten. In der Praxis zählt der Hygieneplan. Im Büro soll man von der Reinigung möglichst nichts merken. Deshalb haben wir für jede Gruppe eine eigene Seite.",
  sections: [
    {
      id: "gruppen",
      title: "Finden Sie Ihren Bereich",
      blocks: [{ kind: "links", items: AUDIENCES.map(({ slug, href, title, line }) => ({ href, title, line, bild: BILDER[slug] })) }],
    },
    {
      id: "ueberall",
      title: "Das gilt für alle",
      blocks: [
        {
          kind: "angaben",
          items: [
            { term: "Ein Ansprechpartner", text: "Ihr fester Ansprechpartner ist der Inhaber persönlich. Vom ersten Gespräch bis zum laufenden Betrieb." },
            { term: "Ein schriftlicher Plan", text: "Darin steht, was wir tun und wie oft. So wissen beide Seiten, was vereinbart ist." },
            { term: "Klare Meldewege", text: "Telefon, WhatsApp oder QR-Code im Objekt. Meldungen kommen direkt bei uns an." },
            { term: "Ehrliche Auskunft", text: "Passt ein Auftrag nicht zu uns, sagen wir es." },
          ],
        },
      ],
    },
  ],
  cta: { title: "Worum geht es bei Ihnen?" },
  updatedAt: "2026-12-23",
};
