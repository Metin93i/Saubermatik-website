import type { Schritt } from "@/content/types";
import type { FaqItem } from "@/lib/seo/jsonld";

export const KONTAKT = {
  path: "/kontakt",
  meta: {
    title: "Kontakt: Angebot für Ihre Reinigung anfragen",
    description:
      "Reinigung in Meßstetten, im Zollernalbkreis und Umgebung anfragen: per Formular, Telefon oder WhatsApp. Besichtigung und Angebot sind kostenlos.",
  },
  crumb: "Kontakt",
  h1: "Angebot anfragen",
  lead: "Beschreiben Sie kurz Ihr Gebäude. Wir melden uns in der Regel innerhalb eines Werktags. Besichtigung und Angebot sind kostenlos und unverbindlich.",
  updatedAt: "2026-12-23",
} as const;

export const NACH_DER_ANFRAGE: readonly Schritt[] = [
  { title: "Wir melden uns", text: "In der Regel innerhalb eines Werktags. So, wie Sie es im Formular gewählt haben." },
  { title: "Wir sehen uns das Gebäude an", text: "Der Termin ist kostenlos. Wir klären, was gemacht werden soll, wie oft und wann." },
  { title: "Sie bekommen ein Angebot", text: "Schriftlich und unverbindlich. Darin steht genau, was enthalten ist. Dann entscheiden Sie." },
];

export const KONTAKT_FAQ: readonly FaqItem[] = [
  {
    question: "Welche Angaben brauchen Sie für ein Angebot?",
    answer:
      "Für den Anfang reichen Leistung, Art des Gebäudes, Ort und ein Weg, wie wir Sie erreichen. Fläche, Etagen oder Anzahl der Fenster helfen uns, sind aber freiwillig. Den Rest klären wir bei der Besichtigung.",
  },
  {
    question: "Kann ich vorher Fotos schicken?",
    answer:
      "Ja, gern. Im Formular können Sie bis zu fünf Fotos oder PDF anhängen. Oder Sie schicken die Fotos per WhatsApp. Am besten ein Bild vom ganzen Gebäude und eines aus der Nähe.",
  },
  {
    question: "Kann ich ein Leistungsverzeichnis hochladen?",
    answer:
      "Ja. Als Hausverwaltung oder Betrieb können Sie Ihr Leistungsverzeichnis als PDF anhängen. Wir rechnen dann genau das, was darin steht. Fällt uns etwas auf, sagen wir es Ihnen.",
  },
  {
    question: "Was ist, wenn mein Ort weiter weg liegt?",
    answer:
      "Schicken Sie die Anfrage trotzdem. Regelmäßig reinigen wir rund um Meßstetten. Einzelne Aufträge übernehmen wir bis Stuttgart und an den Bodensee. Wir sagen Ihnen offen, ob es passt. Die Liste steht unter [Einsatzgebiet](/standorte).",
  },
];
