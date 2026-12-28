/**
 * Alle Leistungen in fester Reihenfolge. Eine Quelle für Menü, Fuß, Formular und Seiten.
 * Die Texte der Leistungsseiten liegen in `content/leistungen/`.
 * `fern: true` heißt: Größere Aufträge übernehmen wir auch in den Orten weiter weg, zum Beispiel in Stuttgart.
 */
export type ServiceGroup = "glas" | "innen" | "objekt";

export const SERVICE_GROUPS: Record<ServiceGroup, string> = {
  glas: "Glas und Fassade",
  innen: "Innenräume",
  objekt: "Rund ums Objekt",
};

export const SERVICES = [
  {
    slug: "unterhaltsreinigung",
    title: "Unterhaltsreinigung",
    line: "Regelmäßige Reinigung von Büro, Praxis und Gewerbe",
    group: "innen",
    fern: false,
  },
  {
    slug: "fenster-glasreinigung",
    title: "Fenster- und Glasreinigung",
    line: "Fenster und Glasflächen, auch in der Höhe",
    group: "glas",
    fern: true,
  },
  {
    slug: "raffstore-lamellenreinigung",
    title: "Raffstore- und Lamellenreinigung",
    line: "Außenliegender Sonnenschutz, schonend gereinigt",
    group: "glas",
    fern: true,
  },
  {
    slug: "grundreinigung",
    title: "Grund- und Bauendreinigung",
    line: "Einmal gründlich, zum Beispiel nach Bau, Umbau oder Auszug",
    group: "innen",
    fern: true,
  },
  {
    slug: "treppenhausreinigung",
    title: "Treppenhausreinigung",
    line: "Für Hausverwaltungen, Vermieter und Eigentümergemeinschaften",
    group: "innen",
    fern: false,
  },
  {
    slug: "hausmeisterservice",
    title: "Hausmeisterservice",
    line: "Regelmäßige Kontrolle und kleine Arbeiten am Objekt",
    group: "objekt",
    fern: false,
  },
  {
    slug: "gruenanlagenpflege",
    title: "Grünanlagenpflege",
    line: "Gartenpflege für Wohnanlagen und Firmen: Rasen, Hecken, Beete und Wege",
    group: "objekt",
    fern: false,
  },
  {
    slug: "winterdienst",
    title: "Winterdienst",
    line: "Räumen und Streuen nach schriftlicher Vereinbarung",
    group: "objekt",
    fern: false,
  },
  {
    slug: "fassadenreinigung",
    title: "Fassadenreinigung",
    line: "Schonende Reinigung von Fassadenflächen",
    group: "glas",
    fern: true,
  },
  {
    slug: "entruempelung",
    title: "Entrümpelung",
    line: "Räumen und besenrein übergeben",
    group: "objekt",
    fern: true,
  },
] as const satisfies readonly { slug: string; title: string; line: string; group: ServiceGroup; fern: boolean }[];

export type Service = (typeof SERVICES)[number];
export type ServiceSlug = Service["slug"];

export function getService(slug: ServiceSlug): Service {
  const found = SERVICES.find((s) => s.slug === slug);
  if (!found) throw new Error(`Unbekannte Leistung: ${slug}`);
  return found;
}

export function isServiceSlug(value: string): value is ServiceSlug {
  return SERVICES.some((s) => s.slug === value);
}

export function servicesInGroup(group: ServiceGroup): Service[] {
  return SERVICES.filter((s) => s.group === group);
}
