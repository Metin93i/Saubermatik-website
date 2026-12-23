import type { ServiceSlug } from "@/lib/config/services";

/** Auswahlfelder der Formulare. Eine Quelle für Formular, Prüfung und E-Mail. */
/** `breit`: Die Antwort ist lang und bekommt zwei Spalten. */
export type Wahl = { value: string; label: string; breit?: true };

/** Kurze Namen, damit sie auf dem Handy in zwei Spalten passen. */
export const LEISTUNGEN = [
  { value: "unterhaltsreinigung", label: "Regelmäßige Reinigung" },
  { value: "fenster-glasreinigung", label: "Fenster und Glas" },
  { value: "raffstore-lamellenreinigung", label: "Raffstore und Lamellen" },
  { value: "grundreinigung", label: "Grundreinigung" },
  { value: "treppenhausreinigung", label: "Treppenhaus" },
  { value: "hausmeisterservice", label: "Hausmeister" },
  { value: "gruenanlagenpflege", label: "Garten und Grünpflege" },
  { value: "winterdienst", label: "Winterdienst" },
  { value: "fassadenreinigung", label: "Fassade" },
  { value: "entruempelung", label: "Entrümpelung" },
  { value: "sonstiges", label: "Etwas anderes" },
] as const satisfies readonly (Wahl & { value: ServiceSlug | "sonstiges" })[];

export const OBJEKTARTEN = [
  { value: "wohnanlage", label: "Mehrfamilienhaus oder Wohnanlage", breit: true },
  { value: "buero", label: "Büro oder Gewerbe" },
  { value: "praxis", label: "Praxis" },
  { value: "privat", label: "Privathaus oder Wohnung" },
  { value: "sonstiges", label: "Etwas anderes" },
] as const satisfies readonly Wahl[];
export type Objektart = (typeof OBJEKTARTEN)[number]["value"];

export const FLAECHEN = [
  { value: "bis-100", label: "bis 100\u00a0m²" },
  { value: "100-300", label: "100 bis 300\u00a0m²" },
  { value: "300-1000", label: "300 bis 1.000\u00a0m²" },
  { value: "ueber-1000", label: "über 1.000\u00a0m²" },
  { value: "unbekannt", label: "weiß ich nicht" },
] as const satisfies readonly Wahl[];

export const HOEHEN = [
  { value: "eg", label: "nur Erdgeschoss" },
  { value: "bis-2", label: "bis zum 2. Stock" },
  { value: "hoeher", label: "höher" },
  { value: "unbekannt", label: "weiß ich nicht" },
] as const satisfies readonly Wahl[];

/** Kurz genug für die schmale Liste am kleinen Laptop. */
export const INTERVALLE = [
  { value: "einmalig", label: "einmalig" },
  { value: "arbeitstag", label: "an jedem Arbeitstag" },
  { value: "mehrmals-woche", label: "2 bis 3 Mal pro Woche" },
  { value: "woche", label: "jede Woche" },
  { value: "zwei-wochen", label: "alle zwei Wochen" },
  { value: "monat", label: "jeden Monat" },
  { value: "mehrmals-jahr", label: "3 bis 4 Mal im Jahr" },
  { value: "jahr", label: "1 bis 2 Mal im Jahr" },
  { value: "saison", label: "nach Saison" },
  { value: "offen", label: "noch offen" },
] as const satisfies readonly Wahl[];

export const STARTS = [
  { value: "bald", label: "so bald wie möglich" },
  { value: "drei-monate", label: "in 1 bis 3 Monaten" },
  { value: "spaeter", label: "später" },
  { value: "termin", label: "zum Wunschtermin" },
] as const satisfies readonly Wahl[];

export const KANAELE = [
  { value: "email", label: "E-Mail" },
  { value: "telefon", label: "Anruf" },
  { value: "whatsapp", label: "WhatsApp" },
] as const satisfies readonly Wahl[];
export type Kanal = (typeof KANAELE)[number]["value"];

export const ZEITEN = [
  { value: "vormittags", label: "vormittags" },
  { value: "nachmittags", label: "nachmittags" },
  { value: "abends", label: "abends" },
] as const satisfies readonly Wahl[];

/** Frage auf der Dankeseite: Wie sind Sie auf uns gekommen? */
export const QUELLEN = [
  { value: "suche", label: "Google oder andere Suche" },
  { value: "ki", label: "ChatGPT oder andere KI" },
  { value: "empfehlung", label: "Empfehlung" },
  { value: "gesehen", label: "Vor Ort gesehen" },
  { value: "anders", label: "Anders" },
] as const satisfies readonly Wahl[];

export function labelOf(list: readonly Wahl[], value: string | undefined): string {
  return list.find((w) => w.value === value)?.label ?? "";
}

/** Anhänge: Fotos und PDF. */
export const MAX_DATEIEN = 5;
export const MAX_BYTES = 9 * 1024 * 1024;

/** So lange bleiben Anfragen auf dem Server. Steht so auch in der Datenschutzerklärung. */
export const AUFBEWAHRUNG_TAGE = 180;
