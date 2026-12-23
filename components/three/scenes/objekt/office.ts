import type { ModelBuilder } from "../../kit/builder";
import type { KitMaterials } from "../../kit/materials";
import { foliageGeometry } from "../../kit/plants";
import { BODY, FLOORS } from "./layout";

const y = FLOORS[2];

function chair(b: ModelBuilder, M: KitMaterials, x: number, z: number, rotation: number) {
  b.at([x, y, z], rotation, () => {
    b.rbox([0.46, 0.07, 0.46], [0, 0.46, 0], M.board, 0.03);
    b.rbox([0.44, 0.5, 0.06], [0, 0.78, -0.22], M.board, 0.03);
    b.cyl(0.05, 0.4, [0, 0.24, 0], M.frame);
    b.cyl(0.46, 0.04, [0, 0.03, 0], M.frame);
  });
}

function desk(b: ModelBuilder, M: KitMaterials, x: number, z: number, rotation: number) {
  b.at([x, y, z], rotation, () => {
    b.box([1.6, 0.04, 0.78], [0, 0.73, 0], M.board);
    for (const s of [-0.74, 0.74]) b.box([0.05, 0.71, 0.66], [s, 0.355, 0], M.frame);
    b.box([0.6, 0.36, 0.03], [0.05, 1.08, -0.2], M.frame);
    b.box([0.05, 0.18, 0.05], [0.05, 0.83, -0.22], M.frame);
    b.box([0.44, 0.02, 0.15], [0.05, 0.76, 0.12], M.boardWarm, { cast: false });
  });
  const dz = Math.cos(rotation) * 0.72;
  chair(b, M, x + Math.sin(rotation) * 0.72, z + dz, rotation + Math.PI);
}

const x0 = BODY.x0 + BODY.wall;
const x1 = BODY.x1 - BODY.wall;
const z0 = BODY.z0 + BODY.wall;
const z1 = BODY.z1 - BODY.wall;

/** Oberstes Geschoss: Boden und Trennwände. Sichtbar, wenn das Dach abhebt. */
export function drawOfficeRooms(b: ModelBuilder, M: KitMaterials) {
  b.box([x1 - x0, 0.08, z1 - z0], [(x0 + x1) / 2, y - 0.02, 0], M.base, { cast: false });

  // Trennwände: Besprechung vorne rechts, Teeküche hinten rechts
  const wall = 2.5;
  b.box([0.1, wall, 3.1], [3.6, y + wall / 2, z1 - 1.55], M.board);
  b.box([2.9, wall, 0.1], [x1 - 1.45, y + wall / 2, 1.05], M.board);
  b.box([0.1, wall, 2.5], [3.6, y + wall / 2, z0 + 1.25], M.board);
}

/** Möbel und Pflanzen im Büro. */
export function drawOfficeFurniture(b: ModelBuilder, M: KitMaterials) {
  // Arbeitsplätze
  for (const x of [-3.9, -2.1]) {
    desk(b, M, x, 2.55, 0);
    desk(b, M, x, 1.72, Math.PI);
  }
  for (const x of [-3.9, -2.1, -0.3]) desk(b, M, x, -2.5, 0);

  // Regal an der Rückwand
  b.box([3.4, 1.9, 0.36], [-3.2, y + 0.95, z0 + 0.2], M.boardWarm);
  for (let i = 0; i < 4; i++) b.box([3.3, 0.03, 0.38], [-3.2, y + 0.4 + i * 0.42, z0 + 0.21], M.frame, { cast: false });

  // Besprechungstisch
  b.rbox([2.3, 0.06, 1.05], [5.7, y + 0.74, 2.6], M.board, 0.02);
  b.box([1.5, 0.7, 0.08], [5.7, y + 0.36, 2.6], M.frame);
  for (const x of [4.95, 5.7, 6.45]) {
    chair(b, M, x, 3.45, Math.PI);
    chair(b, M, x, 1.75, 0);
  }

  // Teeküche
  b.box([3.6, 0.9, 0.62], [5.75, y + 0.45, z0 + 0.32], M.boardWarm);
  b.box([3.66, 0.04, 0.66], [5.75, y + 0.92, z0 + 0.33], M.frame);
  b.box([3.6, 0.7, 0.36], [5.75, y + 1.95, z0 + 0.2], M.board);
  b.cyl(0.8, 0.05, [5.6, y + 1.05, -1.6], M.board);
  b.cyl(0.07, 1.05, [5.6, y + 0.52, -1.6], M.frame);

  // Pflanzen
  for (const [x, z, s] of [
    [-4.75, 0.4, 1.0],
    [2.95, 3.6, 1.15],
    [7.1, -0.2, 0.9],
  ] as const) {
    b.cyl(0.36, 0.4, [x, y + 0.2, z], M.boardWarm);
    b.add(foliageGeometry(2), M.crown, [x, y + 0.85, z], [s * 0.8, s, s * 0.8]);
  }
}

/** Behandlungsliege mit Kopfteil und Papierauflage. Kopfende bei -z. */
function couch(b: ModelBuilder, M: KitMaterials, x: number, z: number, rotation: number) {
  b.at([x, y, z], rotation, () => {
    b.box([0.5, 0.5, 1.3], [0, 0.27, 0.1], M.frame);
    b.rbox([0.72, 0.14, 1.36], [0, 0.6, 0.34], M.boardWarm, 0.05);
    b.rbox([0.72, 0.14, 0.7], [0, 0.72, -0.62], M.boardWarm, 0.05, { r: [0.4, 0, 0] });
    b.box([0.5, 0.012, 1.3], [0, 0.676, 0.34], M.board, { cast: false });
  });
}

function waitingChair(b: ModelBuilder, M: KitMaterials, x: number, z: number, rotation: number) {
  b.at([x, y, z], rotation, () => {
    b.rbox([0.52, 0.07, 0.5], [0, 0.44, 0], M.boardWarm, 0.03);
    b.rbox([0.52, 0.46, 0.06], [0, 0.72, -0.24], M.boardWarm, 0.03);
    for (const [lx, lz] of [
      [-0.22, -0.2],
      [0.22, -0.2],
      [-0.22, 0.2],
      [0.22, 0.2],
    ] as const) b.box([0.035, 0.42, 0.035], [lx, 0.21, lz], M.frame);
  });
}

/** Praxis: Wartebereich und Empfang links, zwei Behandlungsräume rechts. */
export function drawPracticeFurniture(b: ModelBuilder, M: KitMaterials) {
  // Empfang
  b.box([0.62, 1.08, 2.3], [1.0, y + 0.54, -3.0], M.boardWarm);
  b.box([0.74, 0.05, 2.4], [0.98, y + 1.1, -3.0], M.frame);
  b.box([0.03, 0.36, 0.56], [1.25, y + 1.34, -3.1], M.frame);
  chair(b, M, 1.95, -3.0, -Math.PI / 2);

  // Wartebereich: eine Reihe an der Rückwand, eine am Fenster
  for (const x of [-4.7, -3.95, -3.2, -2.45, -1.7]) waitingChair(b, M, x, z0 + 0.42, 0);
  for (const x of [-3.95, -3.2, -2.45, -1.7]) waitingChair(b, M, x, z1 - 0.45, Math.PI);
  b.cyl(0.85, 0.05, [-3.2, y + 0.42, -1.95], M.board);
  b.cyl(0.08, 0.4, [-3.2, y + 0.2, -1.95], M.frame);

  // Behandlungsräume mit Liege, Schrank und Waschbecken
  couch(b, M, 5.6, 2.6, Math.PI / 2);
  b.box([2.4, 0.9, 0.5], [6.4, y + 0.45, 1.4], M.boardWarm);
  b.box([2.46, 0.04, 0.54], [6.4, y + 0.92, 1.4], M.board);
  couch(b, M, 5.8, -2.35, Math.PI / 2);
  b.box([2.6, 0.9, 0.5], [6.3, y + 0.45, z0 + 0.27], M.boardWarm);
  b.box([2.66, 0.04, 0.54], [6.3, y + 0.92, z0 + 0.28], M.board);

  for (const [x, z, s] of [
    [-4.8, 0.2, 1.05],
    [2.95, 3.6, 1.15],
  ] as const) {
    b.cyl(0.36, 0.4, [x, y + 0.2, z], M.boardWarm);
    b.add(foliageGeometry(2), M.crown, [x, y + 0.85, z], [s * 0.8, s, s * 0.8]);
  }
}

/** Reinigungswagen mit Eimern, Presse und Müllsack. */
export function drawTrolley(b: ModelBuilder, M: KitMaterials) {
  b.box([0.55, 0.06, 1.0], [0, 0.16, 0], M.frame);
  for (const [x, z] of [
    [-0.22, -0.4],
    [0.22, -0.4],
    [-0.22, 0.4],
    [0.22, 0.4],
  ] as const) {
    b.cyl(0.12, 0.05, [x, 0.07, z], M.frame, { r: [0, 0, Math.PI / 2] });
  }
  b.rbox([0.44, 0.34, 0.36], [0, 0.36, 0.26], M.orange, 0.03);
  b.rbox([0.44, 0.34, 0.3], [0, 0.36, -0.12], M.board, 0.03);
  b.rbox([0.44, 0.7, 0.26], [0, 0.6, -0.44], M.boardWarm, 0.04);
  for (const x of [-0.25, 0.25]) b.box([0.03, 0.95, 0.03], [x, 0.62, -0.3], M.frame);
  b.box([0.53, 0.03, 0.03], [0, 1.08, -0.3], M.frame);
  b.box([0.5, 0.03, 0.34], [0, 0.82, 0.12], M.frame);
}
