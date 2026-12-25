import * as THREE from "three";
import type { ModelBuilder } from "../../kit/builder";
import type { KitMaterials } from "../../kit/materials";
import { drawShrub, drawTree } from "../../kit/plants";
import { HILL, hillEdge, hillHeight, LAWN, PLATE, SIDEWALK, TOWER } from "./layout";

export type SiteMaterials = {
  plate: THREE.Material;
  path: THREE.Material;
  street: THREE.Material;
  terrain: THREE.Material;
  lawn: THREE.Material;
  lawnLight: THREE.Material;
  crown: THREE.Material;
  crownDark: THREE.Material;
};

/** Bodenflächen: Platte, Vorplatz, Gehweg, Straße, Stellplätze, Rasen. */
export function drawGround(b: ModelBuilder, M: KitMaterials, S: SiteMaterials) {
  const flat = { cast: false };
  const width = PLATE.x1 - PLATE.x0;
  const depth = PLATE.z1 - PLATE.z0;
  b.rbox([width, PLATE.thickness, depth], [(PLATE.x0 + PLATE.x1) / 2, -PLATE.thickness / 2, (PLATE.z0 + PLATE.z1) / 2], S.plate, 0.05, flat);

  // Straße, Bordstein, Gehweg mit Fugen
  const mid = (PLATE.x0 + PLATE.x1) / 2;
  b.box([width - 0.02, 0.03, PLATE.z1 - 0.01 - SIDEWALK.z1], [mid, 0.015, (PLATE.z1 + SIDEWALK.z1) / 2], S.street, flat);
  b.box([width - 0.02, 0.13, 0.16], [mid, 0.065, SIDEWALK.z1 + 0.02], S.plate, flat);
  b.box([width - 0.02, SIDEWALK.y, SIDEWALK.z1 - SIDEWALK.z0], [mid, SIDEWALK.y / 2, (SIDEWALK.z0 + SIDEWALK.z1) / 2], S.path, flat);
  for (let x = PLATE.x0 + 1.35; x < PLATE.x1; x += 1.35) b.box([0.025, 0.004, SIDEWALK.z1 - SIDEWALK.z0], [x, SIDEWALK.y + 0.002, (SIDEWALK.z0 + SIDEWALK.z1) / 2], S.street, flat);
  for (let x = PLATE.x0 + 2; x < PLATE.x1 - 1; x += 3.4) b.box([1.6, 0.006, 0.1], [x, 0.033, PLATE.z1 - 0.5], M.board, flat);

  // Vorplatz
  b.box([17.2, 0.06, 3.0], [-0.2, 0.03, 6.0], S.path, flat);
  // Stellplätze links
  b.box([3.5, 0.06, 11.2], [-10.8, 0.03, 1.9], S.path, flat);
  for (const z of [-3.6, 1.5, 6.6]) b.box([2.8, 0.006, 0.1], [-10.9, 0.064, z], M.board, flat);

  // Rasen mit Mähstreifen
  const stripe = (LAWN.x1 - LAWN.x0) / LAWN.stripes;
  for (let i = 0; i < LAWN.stripes; i++) {
    b.box([stripe, LAWN.y, LAWN.z1 - LAWN.z0], [LAWN.x0 + (i + 0.5) * stripe, LAWN.y / 2, (LAWN.z0 + LAWN.z1) / 2], i % 2 === 0 ? S.lawn : S.lawnLight, flat);
  }
}

/** Hang aus übereinanderliegenden Kartonschichten. */
export function drawHill(b: ModelBuilder, terrain: THREE.Material) {
  const steps = 108;
  const x0 = PLATE.x0 + 0.02;
  const x1 = PLATE.x1 - 0.02;
  const back = PLATE.z0 + 0.02;
  for (let k = 0; k < HILL.layers; k++) {
    let run: [number, number][] = [];
    const flush = () => {
      if (run.length > 3) {
        const shape = new THREE.Shape();
        shape.moveTo(run[0][0], -back);
        for (const [x, z] of run) shape.lineTo(x, -z);
        shape.lineTo(run[run.length - 1][0], -back);
        shape.closePath();
        const g = new THREE.ExtrudeGeometry(shape, { depth: HILL.step, bevelEnabled: false });
        g.rotateX(-Math.PI / 2);
        b.add(g, terrain, [0, k * HILL.step, 0]);
        g.dispose();
      }
      run = [];
    };
    for (let i = 0; i <= steps; i++) {
      const x = x0 + ((x1 - x0) * i) / steps;
      const z = hillEdge(x, k);
      if (z > back + 0.04) run.push([x, z]);
      else flush();
    }
    flush();
  }
}

/** Bäume, Hecken und Sträucher. */
export function drawPlants(b: ModelBuilder, M: KitMaterials, S: SiteMaterials) {
  const mats = { trunk: M.alu, crown: S.crown, crownDark: S.crownDark };
  const trees: [number, number, number, number][] = [
    [11.9, -5.1, 1.12, 1],
    [9.3, -6.9, 0.95, 2],
    [9.95, -1.7, 0.72, 3],
    [-9.9, -6.6, 1.1, 4],
    [-11.9, -5.2, 0.8, 6],
    [-7.4, -7.3, 0.8, 7],
  ];
  for (const [x, z, s, seed] of trees) drawTree(b, [x, Math.max(hillHeight(x, z), x > LAWN.x0 && z > LAWN.z0 ? LAWN.y : 0), z], s, seed, mats);

  // Geschnittene Hecken: Vorgarten und Grundstücksgrenze
  b.rbox([7.4, 0.75, 0.62], [4.3, 0.42, 6.95], S.crownDark, 0.08);
  b.rbox([2.7, 0.95, 0.6], [11.8, 0.55, -2.5], S.crownDark, 0.1);
  // Beet am Haus
  for (const [x, z, s, seed] of [
    [8.75, 3.6, 0.7, 1],
    [8.75, 2.5, 0.55, 3],
    [8.75, -1.2, 0.75, 4],
  ] as const) {
    drawShrub(b, [x, 0.05, z], s, seed, S.crown, S.crownDark);
  }
}

/** Seitenansicht eines Kombis, nach oben ausgeprägt und in die Tiefe gezogen. */
function carShapes() {
  const body = new THREE.Shape();
  body.moveTo(-2.2, 0.28);
  body.lineTo(2.2, 0.28);
  body.quadraticCurveTo(2.28, 0.62, 2.1, 0.78);
  body.lineTo(1.15, 0.92);
  body.lineTo(-2.1, 0.95);
  body.quadraticCurveTo(-2.28, 0.7, -2.2, 0.28);
  const cabin = new THREE.Shape();
  cabin.moveTo(-2.02, 0.9);
  cabin.lineTo(1.1, 0.9);
  cabin.lineTo(0.42, 1.42);
  cabin.quadraticCurveTo(0.3, 1.48, 0.1, 1.48);
  cabin.lineTo(-1.6, 1.46);
  cabin.quadraticCurveTo(-1.78, 1.44, -1.84, 1.34);
  cabin.closePath();
  return { body, cabin };
}

export function drawCar(b: ModelBuilder, M: KitMaterials, paint: THREE.Material) {
  const { body, cabin } = carShapes();
  const lower = new THREE.ExtrudeGeometry(body, { depth: 1.62, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.09, bevelSegments: 3, curveSegments: 8 });
  const upper = new THREE.ExtrudeGeometry(cabin, { depth: 1.34, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.1, bevelSegments: 3, curveSegments: 8 });
  b.add(lower, paint, [0, 0, -0.81]);
  b.add(upper, M.glassSolid, [0, 0, -0.67]);
  b.rbox([1.75, 0.05, 1.36], [-0.72, 1.53, 0], paint, 0.02);
  for (const x of [-1.38, 1.38]) {
    for (const z of [-0.86, 0.86]) {
      b.cyl(0.64, 0.2, [x, 0.32, z], M.frame, { r: [Math.PI / 2, 0, 0] });
      b.cyl(0.36, 0.215, [x, 0.32, z], M.alu, { r: [Math.PI / 2, 0, 0], cast: false });
    }
  }
  lower.dispose();
  upper.dispose();
}

/** Ausstattung: Leuchten, Briefkästen, Fahrradbügel. */
export function drawFurniture(b: ModelBuilder, M: KitMaterials) {
  for (const x of [-9.5, 8.45]) {
    b.cyl(0.1, 4.3, [x, 2.15, 7.2], M.frame);
    b.box([0.24, 0.07, 1.0], [x, 4.3, 7.55], M.frame);
  }
  // Briefkastenanlage am Eingang
  const lx = TOWER.x0 - 0.55;
  b.box([0.06, 1.65, 0.06], [lx - 0.5, 0.86, 6.15], M.frame);
  b.box([0.06, 1.65, 0.06], [lx + 0.5, 0.86, 6.15], M.frame);
  b.box([1.0, 0.78, 0.34], [lx, 1.22, 6.15], M.alu);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) b.box([0.26, 0.035, 0.01], [lx - 0.32 + i * 0.32, 1.02 + j * 0.24, 6.325], M.frame, { cast: false });
  }
  // Fahrradbügel
  for (const x of [5.6, 6.5, 7.4]) {
    b.cyl(0.05, 0.75, [x, 0.42, 5.75], M.alu);
    b.cyl(0.05, 0.75, [x, 0.42, 6.35], M.alu);
    b.cyl(0.05, 0.65, [x, 0.8, 6.05], M.alu, { r: [Math.PI / 2, 0, 0] });
  }
}
