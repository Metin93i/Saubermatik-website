/**
 * Einsatzgebiet. Eine Quelle für Karte, Tabelle, Ortsseiten und strukturierte Daten.
 *
 * `regelmaessig`: regelmäßige Reinigung und Projekte.
 * `projekt`: einzelne Aufträge wie Glas, Raffstore, Fassade oder Grundreinigung.
 * Einstufung vom Inhaber (Tübingen: 2026-08-21, wöchentliche Aufträge).
 * `page: true` heißt: Der Ort hat eine eigene Seite mit echten Angaben zum Ort.
 */
export type CityTier = "regelmaessig" | "projekt";

export type City = {
  slug: string;
  name: string;
  tier: CityTier;
  /** Lage für die Karte: Breite und Länge in Grad. */
  lat: number;
  lon: number;
  page: boolean;
};

export const CITIES = [
  { slug: "messstetten", name: "Meßstetten", tier: "regelmaessig", lat: 48.181, lon: 8.963, page: false },
  { slug: "albstadt", name: "Albstadt", tier: "regelmaessig", lat: 48.212, lon: 9.024, page: true },
  { slug: "balingen", name: "Balingen", tier: "regelmaessig", lat: 48.275, lon: 8.854, page: true },
  { slug: "hechingen", name: "Hechingen", tier: "regelmaessig", lat: 48.352, lon: 8.963, page: true },
  { slug: "burladingen", name: "Burladingen", tier: "regelmaessig", lat: 48.29, lon: 9.111, page: false },
  { slug: "moessingen", name: "Mössingen", tier: "regelmaessig", lat: 48.406, lon: 9.057, page: false },
  { slug: "rottenburg", name: "Rottenburg", tier: "regelmaessig", lat: 48.477, lon: 8.934, page: false },
  { slug: "tuebingen", name: "Tübingen", tier: "regelmaessig", lat: 48.52, lon: 9.056, page: true },
  { slug: "schoemberg", name: "Schömberg", tier: "regelmaessig", lat: 48.212, lon: 8.76, page: false },
  { slug: "rottweil", name: "Rottweil", tier: "regelmaessig", lat: 48.168, lon: 8.625, page: true },
  { slug: "spaichingen", name: "Spaichingen", tier: "regelmaessig", lat: 48.076, lon: 8.737, page: false },
  { slug: "tuttlingen", name: "Tuttlingen", tier: "regelmaessig", lat: 47.985, lon: 8.818, page: true },
  { slug: "sigmaringen", name: "Sigmaringen", tier: "regelmaessig", lat: 48.087, lon: 9.216, page: true },
  { slug: "reutlingen", name: "Reutlingen", tier: "projekt", lat: 48.491, lon: 9.204, page: false },
  { slug: "villingen-schwenningen", name: "Villingen-Schwenningen", tier: "projekt", lat: 48.06, lon: 8.46, page: false },
  { slug: "ueberlingen", name: "Überlingen", tier: "projekt", lat: 47.769, lon: 9.171, page: false },
  { slug: "stuttgart", name: "Stuttgart", tier: "projekt", lat: 48.778, lon: 9.18, page: false },
] as const satisfies readonly City[];

export type CitySlug = (typeof CITIES)[number]["slug"];

export const CITY_PAGES = CITIES.filter((c) => c.page);
export type CityPageSlug = Extract<(typeof CITIES)[number], { page: true }>["slug"];

export const REGULAR_CITIES = CITIES.filter((c) => c.tier === "regelmaessig");
export const PROJECT_CITIES = CITIES.filter((c) => c.tier === "projekt");

/** Pflichtabsatz für Orte, in denen wir nur einzelne Aufträge übernehmen. Wortlaut nicht ändern. */
export const PROJEKT_ABSATZ = [
  "Unser Kernradius für die regelmäßige Unterhaltsreinigung liegt rund um Meßstetten auf der Schwäbischen Alb.",
  `In Reutlingen, Stuttgart, Villingen-Schwenningen und Überlingen übernehmen wir Projekt- und Sonderaufträge, zum Beispiel Glas- und Fensterreinigung, Raffstore-Reinigung, Grund- und Fassadenreinigung.`,
  "Sie planen dort eine größere regelmäßige Betreuung? Sprechen Sie uns an. Für passende Objekte bauen wir die Betreuung vor Ort gerne auf.",
] as const;
