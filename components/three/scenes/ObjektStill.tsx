"use client";

import { useMemo } from "react";
import { buildModel, wallGeometry, type ModelBuilder } from "../kit/builder";
import { drawFigure } from "../kit/figure";
import { kitMaterials, type KitMaterials } from "../kit/materials";
import type { SceneProps, V3 } from "../scene-types";
import type { ObjektShot } from "../scenes";
import ObjektScene, { config, type StillSetup } from "./ObjektScene";
import { BODY, FLOORS, FRONT_OPENINGS, ROOF_Y, SIDEWALK } from "./objekt/layout";
import { drawPracticeFurniture } from "./objekt/office";

export { config };

/** Mülltonne mit Rädern. Die Tonne steht mit dem Griff nach hinten (-z). */
function drawBin(b: ModelBuilder, M: KitMaterials, position: V3, rotation: number, active = false) {
  const lid = active ? M.orange : M.frame;
  b.at(position, rotation, () => {
    b.rbox([0.56, 0.86, 0.66], [0, 0.55, 0], M.alu, 0.05);
    b.rbox([0.62, 0.09, 0.76], [0, 1.02, 0.01], lid, 0.03, { r: [-0.03, 0, 0] });
    b.box([0.46, 0.04, 0.04], [0, 0.96, -0.42], lid);
    for (const x of [-0.24, 0.24]) b.cyl(0.22, 0.06, [x, 0.11, -0.28], M.frame, { r: [0, 0, Math.PI / 2] });
  });
}

function carton(b: ModelBuilder, M: KitMaterials, size: V3, position: V3, rotation: number | V3 = 0) {
  b.at(position, rotation, () => {
    b.rbox(size, [0, size[1] / 2, 0], M.dust, 0.015);
    b.box([size[0] + 0.004, 0.012, 0.07], [0, size[1] + 0.003, 0], M.board, { cast: false });
  });
}

/** Offene Mulde am Straßenrand, gefüllt mit alten Möbeln. */
function drawSkip(b: ModelBuilder, M: KitMaterials) {
  const depth = 1.42;
  const top = 1.8;
  const foot = 1.3;
  const height = 1.05;
  const slope = Math.atan2(top - foot, height);
  const side = Math.hypot(top - foot, height);
  b.box([foot * 2, 0.06, depth], [0, 0.12, 0], M.street);
  for (const s of [-1, 1]) {
    b.box([0.05, side, depth], [(s * (top + foot)) / 2, 0.1 + height / 2, 0], M.street, { r: [0, 0, -s * slope] });
    // Lange Wand aus fünf Streifen: unten kurz, oben lang.
    for (let i = 0; i < 5; i++) {
      const w = foot + ((top - foot) * (i + 0.5)) / 5;
      b.box([w * 2, height / 5 + 0.004, 0.05], [0, 0.1 + (height * (i + 0.5)) / 5, (s * depth) / 2], M.street);
    }
    b.box([top * 2 + 0.1, 0.07, 0.09], [0, 0.1 + height, (s * depth) / 2], M.alu);
    b.box([0.09, 0.07, depth + 0.1], [s * top, 0.1 + height, 0], M.alu);
  }
  // Inhalt
  b.box([1.6, 0.05, 0.8], [-0.7, 1.2, 0.05], M.board, { r: [0.32, 0.3, 0.42] });
  b.box([1.2, 0.05, 0.7], [0.5, 1.12, -0.1], M.boardWarm, { r: [-0.3, -0.5, -0.24] });
  for (const [x, z] of [
    [-0.2, 0.25],
    [0.12, -0.3],
  ] as const) b.limb([x, 0.7, z], [x + 0.36, 1.85, z - 0.1], 0.03, 0.03, M.frame);
  carton(b, M, [0.52, 0.42, 0.42], [1.02, 0.92, 0.22], [0.1, 0.4, 0.12]);
  carton(b, M, [0.46, 0.36, 0.36], [0.28, 1.02, 0.3], [-0.1, 0.9, 0.06]);
  b.rbox([0.46, 0.08, 0.46], [-1.05, 1.42, -0.2], M.board, 0.03, { r: [0.9, 0.3, 0.3] });
  b.rbox([0.44, 0.5, 0.06], [-1.2, 1.56, -0.32], M.board, 0.03, { r: [0.5, 0.4, 0.5] });
}

/** Person mit Sackkarre und zwei Kartons. */
function drawHandTruck(b: ModelBuilder, M: KitMaterials) {
  drawFigure(b, M, "schieben", { worker: true });
  for (const x of [-0.19, 0.19]) b.limb([x, 1.0, 0.42], [x, 0.14, 0.86], 0.02, 0.02, M.orange);
  b.box([0.42, 0.03, 0.03], [0, 1.0, 0.42], M.orange);
  b.box([0.46, 0.03, 0.34], [0, 0.13, 1.02], M.orange, { r: [-0.3, 0, 0] });
  for (const x of [-0.25, 0.25]) b.cyl(0.26, 0.07, [x, 0.13, 0.8], M.frame, { r: [0, 0, Math.PI / 2] });
  b.at([0, 0.17, 1.06], [-0.44, 0, 0], () => {
    carton(b, M, [0.5, 0.42, 0.38], [0, 0, 0]);
    carton(b, M, [0.42, 0.34, 0.34], [0.02, 0.43, 0]);
  });
}

function setup(shot: ObjektShot): StillSetup {
  const M = kitMaterials();
  switch (shot) {
    case "fenster":
      return { beat: "glas", view: { target: [-4.6, 4.75, 4.8], yaw: -27, pitch: 8, distance: 32.5 }, plainSlats: true };
    case "lamellen":
      return {
        beat: "glas",
        view: { target: [1.2, 3.3, 5.2], yaw: 34, pitch: 6, distance: 34 },
        plainTower: true,
        worker: { kind: "pole", position: [-0.35, 0.1, 7.75], rotation: Math.PI + 0.2, tip: [-0.95, 5.55, 4.68] },
      };
    case "fassade":
      return {
        beat: "glas",
        view: { target: [1.2, 4.4, 5.2], yaw: 30, pitch: 8, distance: 36 },
        plainTower: true,
        plainSlats: true,
        worker: { kind: "pole", position: [1.9, 0.1, 7.75], rotation: Math.PI + 0.2, tip: [2.5, 6.75, 4.62] },
        // Die Wandfläche über den Ladenfenstern ist orange, Fenster und Raffstores bleiben, wie sie sind.
        extra: buildModel((b) => {
          const unten = FLOORS[0] + 3.1;
          const wand = wallGeometry(BODY.width, ROOF_Y - unten, 0.02, FRONT_OPENINGS.filter((o) => o.y > 3).map((o) => ({ ...o, y: o.y - unten })));
          b.at([BODY.cx, unten, BODY.z1 + 0.025], 0, () => b.add(wand, M.orange));
          wand.dispose();
        }),
      };
    case "treppenhaus":
      return {
        beat: "innen",
        view: { target: [-6.2, 3.6, 4.6], yaw: 8, pitch: 7, distance: 25 },
        keepRoof: true,
        worker: { kind: "mop", position: [-5.9, 0.06, 7.2], rotation: -2.3 },
      };
    case "unterhalt":
      return { beat: "innen", view: { target: [0.1, 7.7, 0.2], yaw: 27, pitch: 41, distance: 25 }, worker: { kind: "mop", position: [0.7, FLOORS[2], -0.75], rotation: 0.5 } };
    case "praxis":
      return {
        beat: "innen",
        view: { target: [1.5, 7.9, -0.5], yaw: 21, pitch: 46, distance: 25 },
        empty: true,
        worker: { kind: "mop", position: [-0.9, FLOORS[2], 0.9], rotation: -0.9 },
        extra: buildModel((b) => drawPracticeFurniture(b, M)),
      };
    case "grund":
      return {
        beat: "innen",
        view: { target: [-0.3, 7.6, -0.2], yaw: -22, pitch: 45, distance: 26 },
        empty: true,
        worker: { kind: "mop", position: [-0.2, FLOORS[2], -1.7], rotation: -Math.PI / 2 },
        // Staub liegt noch, wo nicht gereinigt ist. Die Bahnen sind so breit wie der Wischer.
        extra: buildModel((b) => {
          const flat = { cast: false };
          const y = FLOORS[2] + 0.028;
          b.box([3.75, 0.012, 0.9], [-3.3, y, -1.7], M.dust, flat);
          b.box([8.65, 0.012, 5.4], [-0.86, y, 1.45], M.dust, flat);
        }),
      };
    case "hausmeister":
      return {
        beat: "ueberblick",
        view: { target: [-1.4, 1.5, 8.6], yaw: -48, pitch: 12, distance: 21 },
        worker: { kind: null },
        extra: buildModel((b) => {
          const y = SIDEWALK.y;
          for (const [i, x] of [-0.2, 0.62, 1.44].entries()) drawBin(b, M, [x, y, 9.12], i === 1 ? 0.06 : -0.03);
          b.at([-3.6, y, 8.55], 1.2, () => {
            drawFigure(b, M, "schieben", { worker: true });
            drawBin(b, M, [0, 0, 0.9], 0, true);
          });
        }),
      };
    case "raeumen":
      return {
        beat: "ueberblick",
        view: { target: [-1.3, 1.6, 8.9], yaw: 10, pitch: 14, distance: 23 },
        worker: { kind: null },
        extra: buildModel((b) => {
          b.at([1.1, 0.03, 10.6], 0, () => drawSkip(b, M));
          b.at([-4.3, SIDEWALK.y, 8.7], 1.15, () => drawHandTruck(b, M));
          carton(b, M, [0.5, 0.42, 0.42], [-6.1, 0.15, 6.6], 0.2);
          carton(b, M, [0.42, 0.34, 0.36], [-6.55, 0.15, 6.85], -0.3);
        }),
      };
  }
}

/** Nahansichten am Gebäudemodell. Sie werden als Standbild gespeichert und laufen nie live auf der Seite. */
export default function ObjektStill({ shot = "fenster", ...rest }: SceneProps) {
  const still = useMemo(() => setup(shot), [shot]);
  return <ObjektScene {...rest} still={still} />;
}
