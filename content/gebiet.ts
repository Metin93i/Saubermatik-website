import type { Abschnitt } from "@/content/types";
import { PROJECT_CITIES, REGULAR_CITIES, type City } from "@/lib/config/cities";
import { SERVICES, type Service } from "@/lib/config/services";

/** „[Balingen](/standorte/balingen), Burladingen, …“: Orte mit eigener Seite sind verlinkt. */
const orte = (cities: readonly City[]) => cities.map((c) => (c.page ? `[${c.name}](/standorte/${c.slug})` : c.name)).join(", ");

/** „A, B und C“ */
const aufzaehlen = (all: readonly string[]) => `${all.slice(0, -1).join(", ")} und ${all[all.length - 1]}`;

const link = (s: Service) => `[${s.title}](/leistungen/${s.slug})`;

/** Büro und Praxis haben eigene Seiten. Viele suchen genau diese Wörter. */
const RAEUME = ["[Büroreinigung](/zielgruppen/buero-gewerbe)", "[Praxisreinigung](/zielgruppen/praxen-gesundheitswesen)"];

/**
 * Wo es eine Leistung gibt. Steht am Ende jeder Leistungs- und Branchenseite.
 * Die Orte passen zu `areaServed` in den strukturierten Daten und zur Tabelle auf /standorte.
 */
export function ortsliste(title: string, fern: boolean): Abschnitt {
  return {
    id: "orte",
    title,
    blocks: [
      {
        kind: "angaben",
        items: [
          { term: "Zollernalbkreis, Rottweil und Umgebung", text: `${orte(REGULAR_CITIES)}. Auch in den Orten dazwischen.` },
          ...(fern ? [{ term: "Weiter weg, für größere Aufträge", text: `${orte(PROJECT_CITIES)}.` }] : []),
        ],
      },
    ],
  };
}

/** Alle zehn Leistungen in einem Ort. Für Ortsseiten, die nicht schon selbst alle nennen. */
export function leistungenIn(ort: string): Abschnitt {
  return {
    id: "alle-leistungen",
    title: `Alle Leistungen in ${ort}`,
    blocks: [
      {
        kind: "angaben",
        items: [
          { term: "Regelmäßig", text: `${aufzaehlen([...RAEUME, ...SERVICES.filter((s) => !s.fern).map(link)])}.` },
          { term: "Einzeln oder mit festen Terminen", text: `${aufzaehlen(SERVICES.filter((s) => s.fern).map(link))}.` },
        ],
      },
    ],
  };
}
