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

/** Oberstes Geschoss: Büro. Sichtbar, wenn das Dach abhebt. */
export function drawOffice(b: ModelBuilder, M: KitMaterials) {
  const x0 = BODY.x0 + BODY.wall;
  const x1 = BODY.x1 - BODY.wall;
  const z0 = BODY.z0 + BODY.wall;
  const z1 = BODY.z1 - BODY.wall;
  b.box([x1 - x0, 0.08, z1 - z0], [(x0 + x1) / 2, y - 0.02, 0], M.base, { cast: false });

  // Trennwände: Besprechung vorne rechts, Teeküche hinten rechts
  const wall = 2.5;
  b.box([0.1, wall, 3.1], [3.6, y + wall / 2, z1 - 1.55], M.board);
  b.box([2.9, wall, 0.1], [x1 - 1.45, y + wall / 2, 1.05], M.board);
  b.box([0.1, wall, 2.5], [3.6, y + wall / 2, z0 + 1.25], M.board);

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
