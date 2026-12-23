import * as THREE from "three";
import type { V3 } from "../scene-types";
import type { ModelBuilder } from "./builder";
import type { KitMaterials } from "./materials";

/**
 * Maßstabsfiguren wie im Architekturmodell: schlank, ohne Gesicht, richtige Proportionen (1,76 m).
 * Die Figur schaut nach +z. Wer für Saubermatik arbeitet, trägt eine orange Jacke. Alle anderen sind weiß.
 */
export type FigurePose = "stehen" | "gehen" | "stange" | "schieben" | "handy";

type Joints = {
  /** Fuß, Knie je Bein (links, rechts). */
  feet: [V3, V3];
  knees: [V3, V3];
  /** Ellbogen, Hand je Arm (links, rechts). */
  elbows: [V3, V3];
  hands: [V3, V3];
  /** Neigung des Oberkörpers nach vorn. */
  lean: number;
  /** Neigung des Kopfes. Negativ: Blick nach oben. */
  nod: number;
};

const STAND_LEGS: Pick<Joints, "feet" | "knees"> = {
  feet: [
    [-0.11, 0.05, 0.02],
    [0.12, 0.05, -0.05],
  ],
  knees: [
    [-0.1, 0.48, 0.03],
    [0.11, 0.48, -0.01],
  ],
};

const STEP_LEGS: Pick<Joints, "feet" | "knees"> = {
  feet: [
    [-0.09, 0.05, 0.3],
    [0.09, 0.08, -0.36],
  ],
  knees: [
    [-0.09, 0.49, 0.2],
    [0.09, 0.47, -0.08],
  ],
};

const POSES: Record<FigurePose, Joints> = {
  stehen: {
    ...STAND_LEGS,
    elbows: [
      [-0.25, 1.15, -0.03],
      [0.25, 1.15, -0.03],
    ],
    hands: [
      [-0.24, 0.89, 0.07],
      [0.24, 0.89, 0.07],
    ],
    lean: 0,
    nod: 0,
  },
  gehen: {
    ...STEP_LEGS,
    elbows: [
      [-0.25, 1.16, -0.12],
      [0.25, 1.16, 0.06],
    ],
    hands: [
      [-0.23, 0.92, -0.14],
      [0.22, 0.95, 0.24],
    ],
    lean: 0.05,
    nod: 0,
  },
  stange: {
    ...STAND_LEGS,
    feet: [
      [-0.13, 0.05, 0.2],
      [0.14, 0.05, -0.2],
    ],
    knees: [
      [-0.12, 0.48, 0.14],
      [0.12, 0.48, -0.04],
    ],
    elbows: [
      [-0.26, 1.2, 0.16],
      [0.26, 1.12, 0.1],
    ],
    hands: [
      [-0.02, 1.36, 0.34],
      [0.03, 1.04, 0.29],
    ],
    lean: -0.04,
    nod: -0.34,
  },
  schieben: {
    ...STEP_LEGS,
    elbows: [
      [-0.27, 1.1, 0.14],
      [0.27, 1.1, 0.14],
    ],
    hands: [
      [-0.2, 0.99, 0.42],
      [0.2, 0.99, 0.42],
    ],
    lean: 0.14,
    nod: 0.1,
  },
  handy: {
    ...STAND_LEGS,
    elbows: [
      [-0.25, 1.15, -0.02],
      [0.3, 1.18, 0.14],
    ],
    hands: [
      [-0.24, 0.89, 0.07],
      [0.2, 1.4, 0.38],
    ],
    lean: 0.02,
    nod: 0.18,
  },
};

let torso: THREE.LatheGeometry | null = null;

/** Oberkörper als glatte Drehform: Hüfte, Taille, Brust, Schultern, Hals. */
function torsoGeometry() {
  if (!torso) {
    const profile: [number, number][] = [
      [0, 0.8],
      [0.14, 0.81],
      [0.178, 0.86],
      [0.18, 0.94],
      [0.163, 1.04],
      [0.168, 1.14],
      [0.19, 1.27],
      [0.205, 1.36],
      [0.203, 1.41],
      [0.165, 1.46],
      [0.075, 1.5],
      [0.058, 1.53],
      [0.056, 1.58],
      [0, 1.585],
    ];
    torso = new THREE.LatheGeometry(
      profile.map(([x, y]) => new THREE.Vector2(x, y)),
      24,
    );
  }
  return torso;
}

/** Zeichnet eine Figur in den Builder. */
export function drawFigure(b: ModelBuilder, M: KitMaterials, pose: FigurePose, { worker = false }: { worker?: boolean } = {}) {
  const j = POSES[pose];
  const jacket = worker ? M.orange : M.board;
  const trousers = worker ? M.frame : M.boardWarm;
  const skin = M.boardWarm;
  const shoe = worker ? M.frame : M.boardWarm;

  for (const side of [0, 1] as const) {
    const x = side === 0 ? -0.085 : 0.085;
    const hip: V3 = [x, 0.88, 0];
    b.limb(hip, j.knees[side], 0.088, 0.062, trousers);
    b.sphere([0.124, 0.124, 0.124], j.knees[side], trousers);
    b.limb(j.knees[side], j.feet[side], 0.062, 0.048, trousers);
    const [fx, fy, fz] = j.feet[side];
    b.rbox([0.1, 0.08, 0.26], [fx, Math.max(0.04, fy - 0.01), fz + 0.05], shoe, 0.035);
  }

  b.at([0, 0.88, 0], [j.lean, 0, 0], () => {
    b.at([0, -0.88, 0], 0, () => {
      b.add(torsoGeometry(), jacket, [0, 0, 0], [1, 1, 0.62]);
      for (const side of [0, 1] as const) {
        const shoulder: V3 = [side === 0 ? -0.178 : 0.178, 1.39, 0];
        b.sphere([0.13, 0.13, 0.13], shoulder, jacket);
        b.limb(shoulder, j.elbows[side], 0.062, 0.046, jacket);
        b.sphere([0.092, 0.092, 0.092], j.elbows[side], jacket);
        b.limb(j.elbows[side], j.hands[side], 0.045, 0.034, jacket);
        b.sphere([0.085, 0.095, 0.085], j.hands[side], skin);
      }
      b.at([0, 1.56, 0], [j.nod, 0, 0], () => {
        b.sphere([0.162, 0.222, 0.195], [0, 0.1, 0.012], skin);
        if (worker) {
          // Kappe
          b.sphere([0.18, 0.15, 0.21], [0, 0.155, 0.005], M.frame);
          b.rbox([0.13, 0.018, 0.12], [0, 0.14, 0.13], M.frame, 0.008);
        }
      });
    });
  });
}
