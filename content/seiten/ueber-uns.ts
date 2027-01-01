import type { PageContent } from "@/content/types";
import { PROJECT_CITIES, REGULAR_CITIES } from "@/lib/config/cities";
import { SERVICES } from "@/lib/config/services";
import { getBusinessPhone } from "@/lib/phone";

const phone = getBusinessPhone();

const names = (list: readonly { name: string }[]) => list.map((c) => c.name).join(", ");

export const UEBER_UNS: PageContent = {
  path: "/ueber-uns",
  meta: {
    title: "Über uns: Wer wir sind und was wir anbieten",
    description:
      "Saubermatik ist eine Reinigungsfirma aus Meßstetten auf der Schwäbischen Alb. Wer wir sind, was wir anbieten und was nicht.",
  },
  crumb: "Über uns",
  h1: "Über Saubermatik",
  lead:
    "Saubermatik Reinigungsservice ist eine Reinigungsfirma aus Meßstetten auf der Schwäbischen Alb. Wir reinigen Büros, Praxen, Treppenhäuser und Fenster und betreuen Gebäude über das ganze Jahr. Sie beauftragen uns direkt, ohne Vermittlungsportal.",
  bild: { photo: "gruenpflege", position: "50% 52%" },
  bewertung: true,
  facts: [
    { term: "Sitz", text: "Meßstetten im Zollernalbkreis" },
    { term: "Auftrag", text: "Direkt bei uns, ohne Vermittlungsportal" },
    { term: "Mitgliedschaft", text: "Handwerkskammer Reutlingen" },
    { term: "Höhenarbeit", text: "Geschult nach DGUV 112-198/199" },
  ],
  sections: [
    {
      id: "haltung",
      title: "So verstehen wir unsere Arbeit",
      blocks: [
        {
          kind: "text",
          text: [
            "Saubermatik entstand aus einer einfachen Überzeugung: In der Reinigung zählt Verlässlichkeit mehr als Werbung. Ein sauberes Treppenhaus fällt niemandem auf. Ein schmutziges fällt allen auf.",
            "Deshalb vereinbaren wir schriftlich, was wir tun. Wir prüfen unsere Arbeit selbst. Und wenn etwas nicht passt, bessern wir nach.",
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
      title: "Bei der Arbeit",
      blocks: [
        { kind: "text", text: "Die Fotos auf dieser Website sind echt und stammen von unseren Einsätzen. Der Film oben auf der Startseite und die 3D-Modelle der Leistungen sind mit KI erstellt. Das steht jeweils dabei." },
        { kind: "fotos", photos: ["glasfassade", "fensterfront"] },
      ],
    },
    {
      id: "kurz",
      title: "Saubermatik in Kürze",
      blocks: [
        {
          kind: "angaben",
          items: [
            { term: "Name", text: "Saubermatik Reinigungsservice" },
            { term: "Standort", text: "Schelmenwasenstraße 11, 72469 Meßstetten" },
            { term: "Leistungen", text: `${SERVICES.map((s) => s.title).join(", ")}` },
            { term: "Schwerpunkt", text: "[Unterhaltsreinigung](/leistungen/unterhaltsreinigung)" },
            { term: "Regelmäßige Reinigung", text: names(REGULAR_CITIES) },
            { term: "Größere Aufträge", text: `${names(PROJECT_CITIES)} und Bodensee` },
            { term: "Erreichbar", text: `Montag bis Samstag, 8 bis 22 Uhr. Telefon und WhatsApp: [${phone.display}](${phone.telHref})` },
            { term: "Antwort", text: "In der Regel innerhalb eines Werktags" },
            { term: "Kosten", text: "Besichtigung und Angebot sind kostenlos und unverbindlich" },
            { term: "Kundenportal", text: "[SecureOps](/secureops), selbst entwickelt und ohne Aufpreis" },
          ],
        },
        {
          kind: "text",
          lang: "en",
          text: "In English: Saubermatik Reinigungsservice is a cleaning company in Meßstetten, southern Germany. We clean offices, medical practices, stairwells, windows and external venetian blinds.",
        },
      ],
    },
    {
      id: "nicht",
      title: "Was wir nicht anbieten",
      blocks: [
        {
          kind: "text",
          text: "Auch das sollten Sie vorher wissen.",
        },
        {
          kind: "liste",
          art: "nein",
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
      { href: "/secureops", title: "Kundenportal SecureOps", line: "Meldungen und ihr Status an einem Ort." },
      { href: "/karriere", title: "Karriere", line: "Bei uns arbeiten." },
    ],
  },
  cta: { title: "Lernen wir uns kennen?", text: "Rufen Sie an oder schreiben Sie uns. Besichtigung und Angebot sind kostenlos und unverbindlich.", photo: false },
  updatedAt: "2027-01-02",
};
