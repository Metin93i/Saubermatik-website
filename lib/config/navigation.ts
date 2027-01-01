import type { Objektart } from "@/lib/anfrage/felder";
import { AUDIENCES } from "@/lib/config/audiences";
import { CITY_PAGES } from "@/lib/config/cities";
import { getService, isServiceSlug, type ServiceSlug } from "@/lib/config/services";

/** Menüpunkte. SecureOps steht bewusst nicht im Hauptmenü, sondern in der zweiten Reihe. */
export const MAIN_NAV = [
  { href: "/zielgruppen", label: "Für wen" },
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

/** Ratgeber, bei denen klar ist, um welche Leistung es geht. */
const LEISTUNG_IM_RATGEBER: Record<string, ServiceSlug> = {
  "kosten-treppenhausreinigung": "treppenhausreinigung",
  "kosten-bueroreinigung": "unterhaltsreinigung",
  "reinigungsfirma-wechseln": "unterhaltsreinigung",
  kehrwoche: "treppenhausreinigung",
  bauendreinigung: "grundreinigung",
  "raffstore-reinigen": "raffstore-lamellenreinigung",
  "reinigungsangebote-vergleichen": "unterhaltsreinigung",
  "reinwasser-verfahren": "fenster-glasreinigung",
};

/** Was schon feststeht, wenn jemand von dieser Seite aus anfragt. */
function anliegenVon(pathname: string): { leistung?: ServiceSlug; objekt?: Objektart; ort?: string } {
  const [, bereich, slug = ""] = pathname.split("/");
  switch (bereich) {
    case "leistungen":
      return { leistung: isServiceSlug(slug) ? slug : undefined };
    case "wissen":
      return { leistung: LEISTUNG_IM_RATGEBER[slug] };
    case "standorte":
      return { ort: CITY_PAGES.find((c) => c.slug === slug)?.name };
    case "zielgruppen":
      return { objekt: AUDIENCES.find((a) => a.slug === slug)?.objekt };
    default:
      return {};
  }
}

/** Ziel des Anfrageknopfs auf einer Seite. Ihre Leistung, ihr Ort oder ihre Gebäudeart ist im Formular dann schon ausgewählt. */
export function anfrageLink(pathname: string): string {
  const query = new URLSearchParams(Object.entries(anliegenVon(pathname)).filter(([, v]) => v)).toString();
  return query ? `${REQUEST_HREF}?${query}` : REQUEST_HREF;
}

/** Vorbereiteter Satz für WhatsApp, passend zur Seite. */
export function whatsappSatz(pathname = ""): string {
  const { leistung, ort } = anliegenVon(pathname);
  if (leistung) return `Guten Tag, ich habe eine Anfrage zum Thema ${getService(leistung).title}.`;
  return `Guten Tag, ich möchte eine Reinigung${ort ? ` in ${ort}` : ""} anfragen.`;
}
