import type { Objektart } from "@/lib/anfrage/felder";

/** Menüpunkte. SecureOps steht bewusst nicht im Hauptmenü, sondern in der zweiten Reihe. */
export const MAIN_NAV = [
  { href: "/zielgruppen", label: "Branchen" },
  { href: "/standorte", label: "Einsatzgebiet" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export const SECOND_NAV = [
  { href: "/qualitaetsmanagement", label: "So arbeiten wir" },
  { href: "/wissen", label: "Ratgeber" },
  { href: "/secureops", label: "Kundenportal SecureOps" },
  { href: "/karriere", label: "Karriere" },
] as const;

export const LEGAL_NAV = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
] as const;

/** Ein Ziel und ein Name für die Anfrage auf der ganzen Seite. */
export const REQUEST_HREF = "/kontakt";
export const REQUEST_LABEL = "Angebot anfragen";

/** Ziel der Anfrage mit vorgewählter Leistung, Gebäudeart oder vorgewähltem Ort. */
export function requestHref(preset: { leistung?: string; objekt?: Objektart; ort?: string }): string {
  const query = new URLSearchParams(Object.entries(preset).filter(([, v]) => v)).toString();
  return query ? `/kontakt?${query}` : REQUEST_HREF;
}
