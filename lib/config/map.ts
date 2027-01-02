import { CITIES, type CitySlug } from "@/lib/config/cities";

/**
 * Maßstabsgerechte, vereinfachte Karte der Region. Eine Einheit sind 100 Meter.
 * Flüsse und See sind von Hand vereinfacht, die Orte liegen auf ihren echten Koordinaten.
 */
type LonLat = readonly [lon: number, lat: number];

const WEST = 8.3;
const NORTH = 48.87;
const KM_PER_LON = 74.2;
const KM_PER_LAT = 111.2;

export const MAP = { width: 940, height: 1330 } as const;

export function project([lon, lat]: LonLat): [number, number] {
  return [(lon - WEST) * KM_PER_LON * 10, (NORTH - lat) * KM_PER_LAT * 10];
}

const round = (v: number) => Math.round(v * 10) / 10;

/** Weiche Linie durch alle Punkte (Catmull-Rom als Bézier). */
function smooth(points: readonly LonLat[], closed = false): string {
  const p = points.map(project);
  const at = (i: number) => (closed ? p[(i + p.length) % p.length] : p[Math.min(p.length - 1, Math.max(0, i))]);
  let d = `M${round(p[0][0])} ${round(p[0][1])}`;
  const last = closed ? p.length : p.length - 1;
  for (let i = 0; i < last; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${round(b[0] + (c[0] - a[0]) / 6)} ${round(b[1] + (c[1] - a[1]) / 6)} ${round(c[0] - (e[0] - b[0]) / 6)} ${round(c[1] - (e[1] - b[1]) / 6)} ${round(c[0])} ${round(c[1])}`;
  }
  return closed ? `${d}Z` : d;
}

const NECKAR: readonly LonLat[] = [
  [8.53, 48.06], [8.6, 48.11], [8.632, 48.168], [8.6, 48.25], [8.573, 48.29], [8.632, 48.362], [8.692, 48.445], [8.78, 48.468],
  [8.925, 48.478], [9.057, 48.516], [9.148, 48.538], [9.235, 48.592], [9.34, 48.628], [9.385, 48.674], [9.416, 48.712], [9.305, 48.742],
  [9.25, 48.785], [9.213, 48.806], [9.232, 48.845], [9.275, 48.876], [9.212, 48.918], [9.2, 49.0],
];

const DONAU: readonly LonLat[] = [
  [8.05, 47.99], [8.3, 47.95], [8.5, 47.951], [8.648, 47.919], [8.73, 47.936], [8.818, 47.984], [8.888, 48.028], [8.935, 48.02],
  [8.97, 48.053], [9.045, 48.085], [9.15, 48.073], [9.217, 48.087], [9.295, 48.068], [9.475, 48.155], [9.645, 48.235], [9.73, 48.28], [9.99, 48.4],
];

const BODENSEE: readonly LonLat[] = [
  [9.035, 47.812], [9.095, 47.797], [9.168, 47.766], [9.225, 47.727], [9.272, 47.692], [9.34, 47.67], [9.48, 47.648], [9.6, 47.58],
  [9.52, 47.52], [9.36, 47.57], [9.24, 47.635], [9.185, 47.662], [9.205, 47.69], [9.165, 47.727], [9.12, 47.756], [9.05, 47.788],
];

const UNTERSEE: readonly LonLat[] = [
  [8.965, 47.732], [9.02, 47.722], [9.1, 47.7], [9.16, 47.668], [9.07, 47.664], [8.98, 47.672], [8.88, 47.652], [8.87, 47.665], [8.94, 47.7],
];

export const RIVERS = [
  { id: "neckar", d: smooth(NECKAR) },
  { id: "donau", d: smooth(DONAU) },
] as const;

export const LAKES = [smooth(BODENSEE, true), smooth(UNTERSEE, true)] as const;

/** Konvexe Hülle: die Fläche um alle Orte mit regelmäßiger Reinigung. */
function hull(points: [number, number][]): [number, number][] {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: [number, number], a: [number, number], b: [number, number]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list: [number, number][]) => {
    const out: [number, number][] = [];
    for (const q of list) {
      while (out.length > 1 && cross(out[out.length - 2], out[out.length - 1], q) <= 0) out.pop();
      out.push(q);
    }
    out.pop();
    return out;
  };
  return [...half(p), ...half(p.reverse())];
}

export const AREA_POINTS = hull(CITIES.filter((c) => c.tier === "regelmaessig").map((c) => project([c.lon, c.lat])))
  .map(([x, y]) => `${round(x)},${round(y)}`)
  .join(" ");

/** Seite der Beschriftung. So überlappt kein Ortsname den anderen. */
const LABEL: Record<CitySlug, { side: "links" | "rechts" | "oben"; dy?: number; dx?: number }> = {
  messstetten: { side: "links", dy: 34, dx: 30 },
  albstadt: { side: "rechts" },
  balingen: { side: "links" },
  hechingen: { side: "links" },
  burladingen: { side: "rechts" },
  moessingen: { side: "rechts" },
  rottenburg: { side: "links" },
  tuebingen: { side: "links", dy: -14 },
  schoemberg: { side: "links" },
  rottweil: { side: "links" },
  spaichingen: { side: "rechts" },
  tuttlingen: { side: "rechts", dy: 16 },
  sigmaringen: { side: "rechts", dy: 18 },
  reutlingen: { side: "rechts" },
  "villingen-schwenningen": { side: "rechts", dy: 40, dx: -90 },
  ueberlingen: { side: "links", dy: -10 },
  stuttgart: { side: "links" },
};

const HOME = CITIES[0];
const home = project([HOME.lon, HOME.lat]);
export const MAP_HOME = { x: round(home[0]), y: round(home[1]) };

/** Orte mit Lage auf der Karte. `far` ist die Entfernung vom Sitz, 0 bis 1. Danach richtet sich die Reihenfolge beim Einblenden. */
export const MAP_CITIES = CITIES.map((c) => {
  const [x, y] = project([c.lon, c.lat]);
  const l = LABEL[c.slug];
  const gap = c.slug === "messstetten" ? 0 : 20;
  return {
    slug: c.slug,
    name: c.name,
    tier: c.tier,
    x: round(x),
    y: round(y),
    far: round(Math.min(1, Math.hypot(x - home[0], y - home[1]) / 700)),
    label: {
      x: round(x + (l.side === "links" ? -gap : gap) + (l.dx ?? 0)),
      y: round(y + 9 + (l.dy ?? 0)),
      anchor: l.side === "links" ? ("end" as const) : ("start" as const),
    },
  };
});
