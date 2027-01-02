import type { Schritt } from "@/content/types";
import type { FaqItem } from "@/lib/seo/jsonld";

export const KONTAKT = {
  path: "/kontakt",
  meta: {
    title: "Kontakt: Angebot für Ihre Reinigung anfragen",
    description:
      "Reinigung in Meßstetten, im Zollernalbkreis und Umgebung anfragen: per Formular, Telefon oder WhatsApp. Das Angebot ist kostenlos.",
  },
  crumb: "Kontakt",
  h1: "Angebot anfragen",
  lead: "Beschreiben Sie kurz Ihr Gebäude. Wir melden uns in der Regel innerhalb eines Werktags. Das Angebot ist kostenlos und unverbindlich.",
  updatedAt: "2027-01-02",
} as const;

export const NACH_DER_ANFRAGE: readonly Schritt[] = [
  { title: "Wir melden uns", text: "In der Regel innerhalb eines Werktags. So, wie Sie es im Formular gewählt haben." },
  { title: "Wir klären die Einzelheiten", text: "Am Telefon oder schriftlich: Was soll gemacht werden, wie oft und wann? Fotos helfen dabei." },
  { title: "Sie bekommen ein Angebot", text: "Schriftlich und unverbindlich. Darin steht genau, was enthalten ist. Dann entscheiden Sie." },
];

export const KONTAKT_FAQ: readonly FaqItem[] = [
  {
    question: "Welche Angaben brauchen Sie für ein Angebot?",
    answer:
      "Für den Anfang reichen Leistung, Art des Gebäudes, Ort und ein Weg, wie wir Sie erreichen. Fläche, Etagen oder Anzahl der Fenster helfen uns, sind aber freiwillig. Den Rest klären wir am Telefon oder schriftlich.",
  },
  {
    question: "Kann ich vorher Fotos schicken?",
    answer:
      "Ja, gern. Im Formular können Sie bis zu fünf Fotos oder PDFs anhängen. Oder Sie schicken die Fotos per WhatsApp. Am besten ein Bild vom ganzen Gebäude und eines aus der Nähe.",
  },
  {
    question: "Kann ich ein Leistungsverzeichnis hochladen?",
    answer:
      "Ja. Als Hausverwaltung oder Betrieb können Sie Ihr Leistungsverzeichnis als PDF anhängen. Dann rechnen wir auf dieser Grundlage. Fällt uns etwas auf, sagen wir es Ihnen.",
  },
  {
    question: "Was ist, wenn mein Ort weiter weg liegt?",
    answer:
      "Schicken Sie die Anfrage trotzdem. Regelmäßig reinigen wir rund um Meßstetten. Größere Aufträge übernehmen wir auch in Stuttgart und am Bodensee. Wir sagen Ihnen, ob es passt. Die Liste steht unter [Einsatzgebiet](/standorte).",
  },
];
