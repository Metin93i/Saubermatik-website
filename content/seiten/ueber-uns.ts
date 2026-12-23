import type { PageContent } from "@/content/types";
import { PROJECT_CITIES, REGULAR_CITIES } from "@/lib/config/cities";
import { SERVICES } from "@/lib/config/services";
import { getBusinessPhone } from "@/lib/phone";

const phone = getBusinessPhone();

const names = (list: readonly { name: string }[]) => list.map((c) => c.name).join(", ");

export const UEBER_UNS: PageContent = {
  path: "/ueber-uns",
  meta: {
    title: "Über uns: Gebäudereinigung aus Meßstetten",
    description:
      "Saubermatik ist ein inhabergeführter Reinigungsbetrieb aus Meßstetten auf der Schwäbischen Alb. Wer wir sind, was wir anbieten und was nicht.",
  },
  crumb: "Über uns",
  h1: "Gebäudereinigung aus Meßstetten",
  lead:
    "Saubermatik ist ein inhabergeführter Reinigungsbetrieb von der Schwäbischen Alb. Wir reinigen Glas, Raffstores, Fassaden und Innenräume und betreuen Gebäude über das ganze Jahr. Wer bei uns anfragt, spricht mit dem Inhaber persönlich. Das bleibt so, vom ersten Anruf bis zum laufenden Betrieb.",
  bild: { karte: "messstetten" },
  facts: [
    { term: "Sitz", text: "Meßstetten im Zollernalbkreis" },
    { term: "Führung", text: "Inhabergeführt" },
    { term: "Mitgliedschaft", text: "Handwerkskammer Reutlingen" },
    { term: "Höhenarbeit", text: "Geschult nach DGUV 112-198/199" },
  ],
  sections: [
    {
      id: "haltung",
      title: "Verlässlich ist besser als laut",
      blocks: [
        {
          kind: "text",
          text: [
            "Saubermatik entstand aus einer einfachen Überzeugung: In der Reinigung zählt Verlässlichkeit mehr als Werbung. Ein sauberes Treppenhaus fällt niemandem auf. Ein schmutziges fällt allen auf.",
            "Deshalb vereinbaren wir schriftlich, was wir tun. Wir prüfen unsere Arbeit selbst. Und wenn etwas nicht passt, sagen Sie es dem, der es entscheiden kann.",
          ],
        },
        {
          kind: "liste",
          items: [
            "Lieber lange für dieselben Häuser arbeiten als einmal glänzen.",
            "Klare Abläufe für Eigentümer, Mieter und Verwaltung.",
            "Fair umgehen mit allen, die im Gebäude leben und arbeiten.",
          ],
        },
      ],
    },
    {
      id: "arbeit",
      title: "Echte Fotos von echten Einsätzen",
      blocks: [
        {
          kind: "text",
          text: "Auf dieser Website sehen Sie zwei Arten von Bildern: Fotos von unseren Einsätzen und Ansichten eines Modells. Symbolbilder mit fremden Menschen verwenden wir nicht.",
        },
        { kind: "foto", photo: "fensterfront" },
      ],
    },
    {
      id: "kurz",
      title: "Saubermatik in Kürze",
      blocks: [
        {
          kind: "angaben",
          items: [
            { term: "Name", text: "Saubermatik Gebäudereinigung" },
            { term: "Standort", text: "Schelmenwasenstraße 11, 72469 Meßstetten" },
            { term: "Leistungen", text: `${SERVICES.map((s) => s.title).join(", ")}` },
            { term: "Spezialität", text: "[Raffstore- und Lamellenreinigung](/leistungen/raffstore-lamellenreinigung)" },
            { term: "Regelmäßige Reinigung", text: names(REGULAR_CITIES) },
            { term: "Einzelne Aufträge", text: `${names(PROJECT_CITIES)} und Bodensee` },
            { term: "Erreichbar", text: `Montag bis Samstag, 8 bis 22 Uhr. Telefon und WhatsApp: [${phone.display}](${phone.telHref})` },
            { term: "Antwort", text: "In der Regel innerhalb eines Werktags" },
            { term: "Kosten", text: "Besichtigung und Angebot sind kostenlos und unverbindlich" },
            { term: "Kundenportal", text: "[SecureOps](/secureops), selbst entwickelt und ohne Aufpreis" },
          ],
        },
        {
          kind: "text",
          lang: "en",
          text: "In English: Saubermatik is an owner-run building cleaning company in Meßstetten, southern Germany. We clean windows, external venetian blinds, facades, offices and stairwells.",
        },
      ],
    },
    {
      id: "nicht",
      title: "Was wir nicht anbieten",
      blocks: [
        {
          kind: "text",
          text: "Auch das gehört zu einer ehrlichen Vorstellung.",
        },
        {
          kind: "liste",
          items: [
            "Keinen Notdienst und keine Bereitschaft rund um die Uhr.",
            "Keine Preisliste im Internet. Den Preis nennen wir nach der kostenlosen Besichtigung.",
            "Keine Arbeiten an Strom, Wasser, Heizung und Brandschutz. Das machen Fachbetriebe.",
            "Keine Niederlassungen in anderen Städten. Unser Standort ist Meßstetten.",
          ],
        },
      ],
    },
  ],
  related: {
    title: "Mehr über uns",
    items: [
      { href: "/qualitaetsmanagement", title: "So arbeiten wir", line: "Vom ersten Gespräch bis zur Kontrolle." },
      { href: "/secureops", title: "Kundenportal SecureOps", line: "Meldungen, Status und Dokumente an einem Ort." },
      { href: "/karriere", title: "Karriere", line: "Bei uns arbeiten." },
    ],
  },
  cta: { title: "Lernen wir uns kennen?", text: "Rufen Sie an oder schreiben Sie uns. Sie sprechen direkt mit dem Inhaber." },
  updatedAt: "2026-12-23",
};
