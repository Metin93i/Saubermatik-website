import { CITIES } from "../config/cities";
import { SERVICES } from "../config/services";

/**
 * Alte Adressen und ihre neuen Ziele. Die erste passende Regel gilt.
 * Ohne diese Regeln laufen Links aus Google und aus Verzeichnissen ins Leere.
 * Bitte nichts löschen: Suchmaschinen rufen alte Adressen noch jahrelang auf.
 *
 * Pfade zu Dateien stehen hier ohne „@/“, weil next.config.ts diese Datei lädt.
 */
type Weiterleitung = {
  source: string;
  destination: string;
  permanent: true;
  has?: { type: "query"; key: string; value: string }[];
};

const oder = (slugs: readonly string[]) => slugs.join("|");

const MIT_SEITE = oder(CITIES.filter((c) => c.page).map((c) => c.slug));
/** Orte, die nur in der Übersicht stehen. Für die Orte weiter weg gibt es dort einen eigenen Abschnitt. */
const NUR_UEBERSICHT = oder(CITIES.filter((c) => !c.page && c.tier === "regelmaessig").map((c) => c.slug));
const WEITER_WEG = oder(CITIES.filter((c) => !c.page && c.tier === "projekt").map((c) => c.slug));
const ALLE_ORTE = oder(CITIES.map((c) => c.slug));
const LEISTUNGEN = oder(SERVICES.map((s) => s.slug));
/** Diese Leistungen beschreibt die Ortsseite nur kurz. Die Leistungsseite passt besser. */
const EINZELN = oder(SERVICES.filter((s) => s.fern).map((s) => s.slug));

/** Frühere Begriffe unter /wissen und was heute dazu passt. */
const BEGRIFFE: Record<string, string> = {
  "haccp-reinigung": "/wissen",
  "ph-werte-bodenreinigung": "/leistungen/grundreinigung",
  "din-13063-krankenhausreinigung": "/zielgruppen/praxen-gesundheitswesen",
  "facility-management-software-cafm": "/secureops",
  "din-31051-instandhaltung-reinigung": "/leistungen/hausmeisterservice",
  "sla-service-level-agreement": "/wissen/reinigungsangebote-vergleichen",
  "farbcode-system-hygiene": "/qualitaetsmanagement",
  "unterhaltsreinigung-vs-grundreinigung": "/wissen/unterhaltsreinigung-oder-grundreinigung",
};

const fest = (source: string, destination: string): Weiterleitung => ({ source, destination, permanent: true });

export const WEITERLEITUNGEN: Weiterleitung[] = [
  fest("/icon.png", "/apple-icon.png"),
  fest("/leistungen/glasreinigung", "/leistungen/fenster-glasreinigung"),
  fest("/leistungen/sonstiges", "/leistungen"),

  // Früher gab es für jeden Ort und jede Leistung eine eigene Seite mit fast gleichem Text.
  fest(`/standorte/:ort(${ALLE_ORTE})/sonstiges`, "/leistungen"),
  fest(`/standorte/:ort(${ALLE_ORTE})/:leistung(${EINZELN})`, "/leistungen/:leistung"),
  fest(`/standorte/:ort(${MIT_SEITE})/:leistung(${LEISTUNGEN})`, "/standorte/:ort"),
  fest(`/standorte/:ort(${ALLE_ORTE})/:leistung(${LEISTUNGEN})`, "/leistungen/:leistung"),

  fest(`/standorte/:ort(${WEITER_WEG})`, "/standorte#projekte"),
  fest(`/standorte/:ort(${NUR_UEBERSICHT})`, "/standorte#nachbarorte"),

  fest("/expertise", "/qualitaetsmanagement"),
  { ...fest("/kontakt", "/karriere"), has: [{ type: "query", key: "type", value: "karriere" }] },

  // Alte Vorschaubilder mit überholten Aussagen. Früher geteilte Links zeigen so das neue Bild.
  fest("/images/og-image.jpg", "/og/saubermatik.jpg"),
  fest("/images/og-secureops.jpg", "/og/saubermatik.jpg"),
  fest("/images/banner-secureops-digitalisierung.png", "/og/saubermatik.jpg"),
  // Auf dem alten Foto ist eine fremde Werbetafel lesbar. Es soll nicht mehr in der Bildersuche stehen.
  fest("/images/einsatz-fensterreinigung-reinwasser.jpg", "/og/foto-glasfassade.jpg"),
  // Diese beiden zeigen ein Kundengebäude ohne Zustimmung.
  fest("/images/einsatz-raffstore-buero.jpg", "/images/einsatz-raffstore-im-einsatz.jpg"),
  fest("/images/einsatz-raffstore-lamellen.jpg", "/images/einsatz-raffstore-im-einsatz.jpg"),

  ...Object.entries(BEGRIFFE).map(([begriff, ziel]) => fest(`/wissen/${begriff}`, ziel)),
];
