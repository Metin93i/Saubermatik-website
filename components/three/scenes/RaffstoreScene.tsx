"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { aimBetween } from "../kit/aim";
import { buildModel, disposeModel, wallGeometry, type Opening } from "../kit/builder";
import { drawFigure } from "../kit/figure";
import { unitBox, unitCylinder } from "../kit/geo";
import { createGroundAo } from "../kit/groundAo";
import { kitMaterials, matte } from "../kit/materials";
import { PAL } from "../kit/palette";
import { drawShrub } from "../kit/plants";
import { fragmentView, loop, useTurntable } from "../kit/rig";
import type { SceneConfig, SceneProps } from "../scene-types";

/**
 * Raffstore-Reinigung: ein Fenster mit außenliegendem Sonnenschutz.
 * Lamelle für Lamelle wird gereinigt. Oben ist schon sauber, unten noch staubig.
 */

const SLATS = 17;
const PITCH = 0.125;
const WIN_W = 2.6;
const WIN_H = SLATS * PITCH + 0.2;
const SILL = 0.95;
const WIN_X = -0.85;
const WALL_Z = -1.0;
const TOP = SILL + WIN_H - 0.2;

const OPENINGS: Opening[] = [
  { x: WIN_X, y: SILL, w: WIN_W, h: WIN_H },
  { x: 2.15, y: SILL, w: 1.1, h: WIN_H },
];

const CLEAN = new THREE.Color("#c2c8cb");
const DUSTY = new THREE.Color("#a89f8d");
const ACTIVE = new THREE.Color(PAL.orange);

function createModel() {
  const M = kitMaterials();
  const ao = createGroundAo({ minX: -4.1, minZ: -1.9, width: 8.2, depth: 4.9 }, 1.6);
  const plate = ao.apply(matte(PAL.base, 0.96));
  const path = ao.apply(matte(PAL.path, 0.96));

  const ground = buildModel((b) => {
    b.rbox([8.2, 0.42, 4.9], [0, -0.21, 0.55], plate, 0.04, { cast: false });
    b.box([8.18, 0.05, 3.0], [0, 0.025, 1.0], path, { cast: false });
    for (const x of [-3, -1.8, -0.6, 0.6, 1.8, 3]) b.box([0.018, 0.004, 3.0], [x, 0.052, 1.0], M.street, { cast: false });
    b.box([8.18, 0.004, 0.018], [0, 0.052, 0.9], M.street, { cast: false });
  });

  const wall = buildModel((b) => {
    const g = wallGeometry(7.4, 4.35, 0.4, OPENINGS);
    b.at([0, 0, WALL_Z], 0, () => {
      b.add(g, M.board);
      b.box([7.42, 0.28, 0.44], [0, 0.14, -0.2], M.path);
      b.box([7.5, 0.05, 0.56], [0, 4.37, -0.2], M.alu, { receive: false });
      for (const o of OPENINGS) {
        const f = 0.075;
        const cy = o.y + o.h / 2;
        const z = -0.24;
        b.box([o.w, o.h, 0.04], [o.x, cy, z - 0.02], M.glassSolid, { cast: false });
        b.box([f, o.h, 0.1], [o.x - o.w / 2 + f / 2, cy, z + 0.03], M.frame);
        b.box([f, o.h, 0.1], [o.x + o.w / 2 - f / 2, cy, z + 0.03], M.frame);
        b.box([o.w, f, 0.1], [o.x, o.y + f / 2, z + 0.03], M.frame);
        b.box([o.w, f, 0.1], [o.x, o.y + o.h - f / 2, z + 0.03], M.frame);
        b.box([o.w + 0.16, 0.045, 0.34], [o.x, o.y - 0.02, -0.06], M.alu);
      }
      b.box([0.075, WIN_H, 0.1], [WIN_X, SILL + WIN_H / 2, -0.21], M.frame);
      // Raffstore: Blende und Führungsschienen
      b.box([WIN_W - 0.02, 0.2, 0.17], [WIN_X, SILL + WIN_H - 0.1, -0.095], M.alu);
      for (const s of [-1, 1]) b.box([0.045, WIN_H, 0.06], [WIN_X + s * (WIN_W / 2 - 0.025), SILL + WIN_H / 2, -0.08], M.alu);
    });
    g.dispose();
    // Pflanzkübel
    b.rbox([1.0, 0.5, 0.6], [-3.05, 0.3, -0.45], M.boardWarm, 0.03);
    drawShrub(b, [-3.15, 0.5, -0.45], 0.8, 1, M.crown, M.crownDark);
    drawShrub(b, [-2.8, 0.5, -0.35], 0.6, 3, M.crown, M.crownDark);
    // Eimer
    b.cyl(0.32, 0.32, [2.35, 0.21, 1.15], M.orange);
    b.cyl(0.34, 0.03, [2.35, 0.36, 1.15], M.frame);
  });

  const person = buildModel((b) => drawFigure(b, M, "stange", { worker: true }));
  const slat = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.6, metalness: 0.05 });
  return { M, ao, plate, path, ground, wall, person, slat };
}

export default function RaffstoreScene({ pointer }: SceneProps) {
  const model = useMemo(() => createModel(), []);
  const { M, ao } = model;
  const root = useRef<THREE.Group>(null);
  const slats = useRef<THREE.InstancedMesh>(null);
  const brush = useRef<THREE.Group>(null);
  const pole = useRef<THREE.Mesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tint = useMemo(() => new THREE.Color(), []);
  const hand = useMemo(() => new THREE.Vector3(1.32, 1.24, 0.62), []);
  const tip = useMemo(() => new THREE.Vector3(), []);

  useTurntable(root, pointer, { base: -0.1, swing: 0.05 });

  useEffect(
    () => () => {
      ao.dispose();
      for (const g of [model.ground, model.wall, model.person]) disposeModel(g);
      for (const m of [model.plate, model.path, model.slat]) m.dispose();
    },
    [ao, model],
  );

  useLayoutEffect(() => {
    const mesh = slats.current;
    if (!mesh) return;
    for (let i = 0; i < SLATS; i++) {
      dummy.position.set(WIN_X, TOP - (i + 0.5) * PITCH, WALL_Z - 0.08);
      dummy.rotation.set(0.72, 0, 0);
      dummy.scale.set(WIN_W - 0.12, 0.012, PITCH * 0.98);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, DUSTY);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [dummy]);

  const painted = useRef(false);
  useFrame(({ clock, gl }) => {
    if (!painted.current) {
      painted.current = true;
      ao.render(gl, [model.wall, model.person]);
    }
    // Eine Runde: alle Lamellen von oben nach unten, kurze Pause, dann von vorn.
    const u = loop(clock.elapsedTime, 34, 0.42);
    const work = Math.min(1, u / 0.86);
    const position = work * SLATS;
    const active = Math.min(SLATS - 1, Math.floor(position));
    const within = position - active;
    const reset = u > 0.94 ? (u - 0.94) / 0.06 : 0;

    const mesh = slats.current;
    if (mesh) {
      for (let i = 0; i < SLATS; i++) {
        if (i < active || work >= 1) tint.copy(CLEAN);
        else if (i === active) tint.copy(DUSTY).lerp(ACTIVE, 0.9);
        else tint.copy(DUSTY);
        if (reset > 0) tint.lerp(DUSTY, reset);
        mesh.setColorAt(i, tint);
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }

    // Bürste fährt die aktive Lamelle entlang, die Stange folgt.
    const sweep = active % 2 === 0 ? within : 1 - within;
    tip.set(WIN_X - WIN_W / 2 + 0.4 + sweep * (WIN_W - 0.8), TOP - (active + 0.5) * PITCH, WALL_Z + 0.06);
    brush.current?.position.copy(tip);
    if (pole.current) {
      tip.z += 0.05;
      aimBetween(pole.current, hand, tip, 0.032);
    }
  });

  return (
    <group ref={root} dispose={null}>
      <primitive object={model.ground} />
      <primitive object={model.wall} />
      <instancedMesh ref={slats} args={[unitBox(), model.slat, SLATS]} castShadow />
      <group position={[1.58, 0.05, 0.86]} rotation={[0, Math.PI + 0.72, 0]}>
        <primitive object={model.person} />
      </group>
      <mesh ref={pole} geometry={unitCylinder()} material={M.frame} castShadow />
      <group ref={brush}>
        <mesh geometry={unitBox()} material={M.orange} scale={[0.4, 0.09, 0.1]} castShadow />
        <mesh geometry={unitBox()} material={M.board} scale={[0.38, 0.11, 0.05]} position={[0, 0, -0.06]} />
      </group>
    </group>
  );
}

export const config: SceneConfig = {
  ...fragmentView(23, [0, 1.62, 0.35], 0.52, 0.28),
  extent: 7,
  light: [-7, 12, 10],
  liveShadows: true,
  groundY: -0.43,
};
