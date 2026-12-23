import * as THREE from "three";
import { wallGeometry, type ModelBuilder, type Opening } from "../../kit/builder";
import type { KitMaterials } from "../../kit/materials";
import { BODY, FLOORS, FRONT_OPENINGS, LEFT_OPENINGS, PARAPET, ROOF_Y, SIDE_OPENINGS, TOWER, WINDOW } from "./layout";

/** Fenster in einer Wandöffnung: zurückgesetztes Glas, schmaler Rahmen, Fensterbank. z = 0 ist die Wandfläche. */
function drawWindow(b: ModelBuilder, M: KitMaterials, o: Opening, { mullions, blind }: { mullions: number; blind: boolean }) {
  const f = 0.06;
  const cy = o.y + o.h / 2;
  const z = -WINDOW.recess;
  b.box([o.w, o.h, 0.04], [o.x, cy, z - 0.02], M.glassSolid, { cast: false });
  b.box([f, o.h, 0.08], [o.x - o.w / 2 + f / 2, cy, z + 0.03], M.frame);
  b.box([f, o.h, 0.08], [o.x + o.w / 2 - f / 2, cy, z + 0.03], M.frame);
  b.box([o.w, f, 0.08], [o.x, o.y + f / 2, z + 0.03], M.frame);
  b.box([o.w, f, 0.08], [o.x, o.y + o.h - f / 2, z + 0.03], M.frame);
  for (let i = 1; i <= mullions; i++) {
    b.box([f, o.h, 0.08], [o.x - o.w / 2 + (i * o.w) / (mullions + 1), cy, z + 0.03], M.frame, { cast: false });
  }
  b.box([o.w + 0.12, 0.04, 0.26], [o.x, o.y - 0.02, -0.05], M.alu);
  if (blind) {
    b.box([o.w - 0.02, 0.17, 0.15], [o.x, o.y + o.h - 0.085, -0.085], M.alu);
    for (const s of [-1, 1]) b.box([0.035, o.h, 0.05], [o.x + s * (o.w / 2 - 0.02), cy, -0.075], M.alu, { cast: false });
  }
}

/** Außenwände mit echten Öffnungen, Fenster, Sockel und Fugen. */
export function drawBody(b: ModelBuilder, M: KitMaterials) {
  const front = wallGeometry(BODY.width, ROOF_Y, BODY.wall, FRONT_OPENINGS);
  const back = wallGeometry(BODY.width, ROOF_Y, BODY.wall, []);
  const side = wallGeometry(BODY.depth - BODY.wall * 2, ROOF_Y, BODY.wall, SIDE_OPENINGS);
  const left = wallGeometry(BODY.depth - BODY.wall * 2, ROOF_Y, BODY.wall, LEFT_OPENINGS);

  b.at([BODY.cx, 0, BODY.z1], 0, () => {
    b.add(front, M.board);
    for (const o of FRONT_OPENINGS) drawWindow(b, M, o, { mullions: o.w > 3 ? 2 : 1, blind: o.y > 3 });
  });
  b.at([BODY.cx, 0, BODY.z0], Math.PI, () => b.add(back, M.board));
  b.at([BODY.x1, 0, 0], Math.PI / 2, () => {
    b.add(side, M.board);
    for (const o of SIDE_OPENINGS) drawWindow(b, M, o, { mullions: 1, blind: o.y > 3 });
  });
  b.at([BODY.x0, 0, 0], -Math.PI / 2, () => {
    b.add(left, M.board);
    for (const o of LEFT_OPENINGS) drawWindow(b, M, o, { mullions: 1, blind: false });
  });
  for (const g of [front, back, side, left]) g.dispose();

  // Kern der beiden unteren Geschosse. Trägt auch den Boden des obersten Geschosses.
  b.box([BODY.width - 0.7, FLOORS[2] - 0.05, BODY.depth - 0.7], [BODY.cx, (FLOORS[2] - 0.05) / 2, 0], M.boardWarm);
  // Sockel und Fallrohr
  b.box([BODY.width + 0.05, 0.3, BODY.depth + 0.05], [BODY.cx, 0.15, 0], M.path);
  for (const [x, z] of [
    [BODY.x1 - 0.32, BODY.z1 + 0.08],
    [BODY.x1 + 0.08, BODY.z0 + 0.4],
  ] as const) {
    b.cyl(0.1, ROOF_Y - 0.1, [x, (ROOF_Y - 0.1) / 2, z], M.alu);
    b.box([0.26, 0.34, 0.26], [x, ROOF_Y - 0.1, z], M.alu);
  }
  // Vordach über den Ladenfenstern
  b.box([BODY.width - 0.9, 0.09, 0.9], [BODY.cx, FLOORS[0] + 3.0, BODY.z1 + 0.42], M.alu, { receive: false });
}

/** Dach mit Attika und Technik. Wird als Ganzes abgehoben. */
export function drawRoof(b: ModelBuilder, M: KitMaterials) {
  const y = ROOF_Y;
  b.box([BODY.width, 0.24, BODY.depth], [BODY.cx, y + 0.12, 0], M.board);
  const t = 0.26;
  b.box([BODY.width, PARAPET, t], [BODY.cx, y + 0.24 + PARAPET / 2, BODY.z1 - t / 2], M.board);
  b.box([BODY.width, PARAPET, t], [BODY.cx, y + 0.24 + PARAPET / 2, BODY.z0 + t / 2], M.board);
  b.box([t, PARAPET, BODY.depth - t * 2], [BODY.x0 + t / 2, y + 0.24 + PARAPET / 2, 0], M.board);
  b.box([t, PARAPET, BODY.depth - t * 2], [BODY.x1 - t / 2, y + 0.24 + PARAPET / 2, 0], M.board);
  // Blechabdeckung
  const cap = y + 0.24 + PARAPET + 0.02;
  b.box([BODY.width + 0.08, 0.04, t + 0.08], [BODY.cx, cap, BODY.z1 - t / 2], M.alu);
  b.box([BODY.width + 0.08, 0.04, t + 0.08], [BODY.cx, cap, BODY.z0 + t / 2], M.alu);
  b.box([t + 0.08, 0.04, BODY.depth - t * 2], [BODY.x0 + t / 2, cap, 0], M.alu);
  b.box([t + 0.08, 0.04, BODY.depth - t * 2], [BODY.x1 - t / 2, cap, 0], M.alu);
  // Lichtkuppeln und Lüftung
  for (const [x, z] of [
    [-2.6, 1.2],
    [-2.6, -1.5],
    [0.2, 1.2],
  ] as const) {
    b.box([1.25, 0.24, 1.25], [x, y + 0.36, z], M.board);
    b.box([1.1, 0.1, 1.1], [x, y + 0.52, z], M.glassSolid, { cast: false });
  }
  b.rbox([2.3, 0.95, 1.5], [4.4, y + 0.72, -1.4], M.alu, 0.04);
  b.box([1.5, 0.06, 0.9], [4.4, y + 1.22, -1.4], M.frame, { cast: false });
  b.cyl(0.4, 0.8, [6.4, y + 0.6, 1.7], M.alu);
}

type TowerMaterials = { mullion: THREE.Material; step: THREE.Material };

/** Treppenturm: zwei gegenläufige Treppenläufe je Geschoss, davor eine Glasfassade. */
export function drawTower(b: ModelBuilder, M: KitMaterials, Z: TowerMaterials) {
  const { x0, x1, z0, z1, height } = TOWER;
  const w = x1 - x0;
  const cx = (x0 + x1) / 2;
  const backWall = 2.35;

  // Kern hinter der Treppe, Boden und Dach
  b.box([w - 0.08, height - 0.1, backWall - z0], [cx, (height - 0.1) / 2, (backWall + z0) / 2], M.board);
  b.box([w - 0.06, 0.3, z1 - backWall - 0.06], [cx, 0.15, (z1 + backWall) / 2], M.path);
  b.box([w + 0.24, 0.2, z1 - z0 + 0.24], [cx, height + 0.1, (z0 + z1) / 2], M.board);
  b.box([w + 0.3, 0.04, z1 - z0 + 0.3], [cx, height + 0.22, (z0 + z1) / 2], M.alu, { receive: false });

  // Treppenläufe
  const n = 9;
  const run = 2.15;
  const start = x0 + 0.62;
  const end = start + run;
  const front = 4.62;
  const rear = 3.1;
  const flightWidth = 1.15;
  for (let f = 0; f < 2; f++) {
    const y0 = FLOORS[f];
    const half = (FLOORS[f + 1] - y0) / 2;
    for (let s = 0; s < n; s++) {
      const rise = half / n;
      b.box([run / n + 0.03, 0.09, flightWidth], [start + (s + 0.5) * (run / n), y0 + (s + 1) * rise - 0.045, front], Z.step);
      b.box([run / n + 0.03, 0.09, flightWidth], [end - (s + 0.5) * (run / n), y0 + half + (s + 1) * rise - 0.045, rear], Z.step);
    }
    // Wangen
    b.limb([start, y0 + 0.02, front + 0.55], [end, y0 + half - 0.08, front + 0.55], 0.06, 0.06, Z.step);
    b.limb([end, y0 + half + 0.02, rear + 0.55], [start, y0 + half * 2 - 0.08, rear + 0.55], 0.06, 0.06, Z.step);
    // Podeste
    b.box([x1 - end - 0.05, 0.12, 2.8], [(x1 + end) / 2, y0 + half - 0.06, (front + rear) / 2], Z.step);
    b.box([start - x0 - 0.05, 0.12, 2.8], [(x0 + start) / 2, y0 + half * 2 - 0.06, (front + rear) / 2], Z.step);
    // Handläufe
    b.limb([start, y0 + 1.0, front + 0.55], [end, y0 + half + 0.9, front + 0.55], 0.025, 0.025, M.frame, { cast: false });
    b.limb([end, y0 + half + 1.0, rear + 0.55], [start, y0 + half * 2 + 0.9, rear + 0.55], 0.025, 0.025, M.frame, { cast: false });
  }
  // Oberstes Podest mit Geländer
  b.box([w - 0.1, 0.12, 1.2], [cx, FLOORS[2] - 0.06, rear], M.board);
  b.box([w - 0.2, 0.04, 0.04], [cx, FLOORS[2] + 1.0, rear + 0.6], M.frame, { cast: false });
  for (let i = 0; i <= 8; i++) b.box([0.025, 1.0, 0.025], [x0 + 0.2 + (i * (w - 0.4)) / 8, FLOORS[2] + 0.5, rear + 0.6], M.frame, { cast: false });

  // Pfosten und Riegel
  const t = 0.06;
  const rows = 10;
  const h = height - 0.05;
  for (let i = 0; i <= 3; i++) b.box([t, h, 0.12], [x0 + (i * w) / 3, h / 2, z1], Z.mullion);
  const sideDepth = z1 - z0;
  for (let i = 1; i <= 5; i++) b.box([0.12, h, t], [x0, h / 2, z1 - (i * sideDepth) / 5], Z.mullion);
  b.box([0.12, h, t], [x1, h / 2, BODY.z1 + 0.03], Z.mullion);
  for (let r = 0; r <= rows; r++) {
    const y = 0.04 + (r * (h - 0.08)) / rows;
    b.box([w + 0.06, t, 0.1], [cx, y, z1], Z.mullion);
    b.box([0.1, t, sideDepth], [x0, y, (z0 + z1) / 2], Z.mullion);
    b.box([0.1, t, z1 - BODY.z1], [x1, y, (z1 + BODY.z1) / 2], Z.mullion);
  }
  // Glas
  const glass = { cast: false, receive: false };
  b.box([w, h, 0.015], [cx, h / 2, z1], M.glassClear, glass);
  b.box([0.015, h, sideDepth], [x0, h / 2, (z0 + z1) / 2], M.glassClear, glass);
  b.box([0.015, h, z1 - BODY.z1], [x1, h / 2, (z1 + BODY.z1) / 2], M.glassClear, glass);

  // Tür in der Mitte, Vordach, Stufe
  const doorX = cx;
  const doorW = w / 3;
  b.box([0.1, 2.35, 0.16], [doorX - doorW / 2, 1.33, z1 + 0.02], M.frame);
  b.box([0.1, 2.35, 0.16], [doorX + doorW / 2, 1.33, z1 + 0.02], M.frame);
  b.box([doorW + 0.1, 0.1, 0.16], [doorX, 2.48, z1 + 0.02], M.frame);
  b.box([0.03, 0.9, 0.04], [doorX + doorW / 2 - 0.2, 1.35, z1 + 0.12], M.alu);
  b.box([w + 0.7, 0.11, 1.75], [cx, 2.86, z1 + 0.86], M.frame);
  b.box([w + 0.4, 0.15, 1.7], [cx, 0.075, z1 + 0.85], M.boardWarm);
}
