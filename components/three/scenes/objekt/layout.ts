import type { Opening } from "../../kit/builder";
import type { V3 } from "../../scene-types";

/**
 * Maße des Modells in Metern. 1 Einheit = 1 Meter.
 * x läuft nach rechts, y nach oben, z zur Straße.
 */
export const PLATE = { x0: -12.6, x1: 13.5, z0: -8.6, z1: 11.5, thickness: 0.7 } as const;

/** Hauptkörper mit drei Geschossen. */
export const BODY = { x0: -5.5, x1: 8, z0: -4.5, z1: 4.5, wall: 0.3, cx: 1.25, width: 13.5, depth: 9 } as const;
export const FLOORS = [0.3, 3.7, 7.0] as const;
export const ROOF_Y = 10.3;
export const PARAPET = 0.62;

/** Treppenturm aus Glas, links vor der Fassade. */
export const TOWER = { x0: -8.8, x1: -5.5, z0: 0.2, z1: 5.4, height: 11.5 } as const;

export const WINDOW = { w: 1.9, h: 1.9, sill: 0.82, step: 2.5, recess: 0.2 } as const;

/** Öffnungen der Straßenseite. x ist relativ zur Wandmitte. */
export const FRONT_OPENINGS: Opening[] = [
  ...[-4.166, 0, 4.166].map((x) => ({ x, y: FLOORS[0] + 0.12, w: 3.566, h: 2.6 })),
  ...[1, 2].flatMap((f) => [-2, -1, 0, 1, 2].map((i) => ({ x: i * WINDOW.step, y: FLOORS[f] + WINDOW.sill, w: WINDOW.w, h: WINDOW.h }))),
];

/** Öffnungen der rechten Seite. */
export const SIDE_OPENINGS: Opening[] = [0, 1, 2].flatMap((f) => [-1.25, 1.25].map((x) => ({ x: x * 1.55, y: FLOORS[f] + WINDOW.sill, w: WINDOW.w, h: WINDOW.h })));

/** Öffnungen der linken Seite. Vorne steht der Treppenturm, daher nur hinten. */
export const LEFT_OPENINGS: Opening[] = [0, 1, 2].map((f) => ({ x: -2.35, y: FLOORS[f] + WINDOW.sill, w: WINDOW.w, h: WINDOW.h }));

export type RaffstoreWindow = {
  /** Mitte der Oberkante des Behangs. */
  p: V3;
  rotationY: number;
  width: number;
  height: number;
  /** Wie weit der Raffstore herabgelassen ist (0..1). */
  drop: number;
};

const HEAD = 0.17;
const BLIND_Z = -0.075;

/** Alle Fenster mit Raffstore: Straßenseite und rechte Seite, erstes und zweites Obergeschoss. */
export const RAFFSTORES: RaffstoreWindow[] = [
  ...FRONT_OPENINGS.filter((o) => o.y > 3).map((o, i) => ({
    p: [BODY.cx + o.x, o.y + o.h - HEAD, BODY.z1 + BLIND_Z] as V3,
    rotationY: 0,
    width: o.w - 0.08,
    height: o.h - HEAD,
    drop: [1, 1, 0.55, 1, 1, 1, 1, 1, 0.62, 1][i],
  })),
  ...SIDE_OPENINGS.filter((o) => o.y > 3).map((o, i) => ({
    p: [BODY.x1 + BLIND_Z, o.y + o.h - HEAD, -o.x] as V3,
    rotationY: Math.PI / 2,
    width: o.w - 0.08,
    height: o.h - HEAD,
    drop: [1, 0.5, 1, 1][i],
  })),
];

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Geländestufen am hinteren Rand: der Hang der Alb als Schichtenmodell. */
export const HILL = { layers: 7, step: 0.42 } as const;

export function hillEdge(x: number, layer: number): number {
  const rise = 1.9 + 3.3 * smoothstep(3.5, 13.5, x) + 1.7 * smoothstep(-5, -12.6, x) + 0.22 * Math.sin(x * 0.85 + 1.1 + layer * 0.35);
  return PLATE.z0 + rise - layer * (0.7 + 0.05 * Math.sin(layer * 2.1));
}

/** Geländehöhe an einer Stelle der Platte. */
export function hillHeight(x: number, z: number): number {
  let h = 0;
  for (let k = 0; k < HILL.layers; k++) if (hillEdge(x, k) > z) h = (k + 1) * HILL.step;
  return h;
}

/** Gehweg vor dem Haus. Hier wird im Winter geräumt. */
export const SIDEWALK = { z0: 7.5, z1: 9.7, y: 0.1 } as const;
export const LAWN = { x0: 8.9, x1: 13.2, z0: -2.9, z1: 7.1, y: 0.1, stripes: 5 } as const;
