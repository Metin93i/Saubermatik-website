import * as THREE from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import type { V3 } from "../scene-types";
import type { ModelBuilder } from "./builder";
import { seeded } from "./rig";

const lumps = new Map<number, THREE.BufferGeometry>();

/** Unregelmäßiger, weicher Laubballen wie Modellbau-Moos. Je Nummer immer gleich. */
export function foliageGeometry(seed: number): THREE.BufferGeometry {
  let g = lumps.get(seed);
  if (!g) {
    const raw = new THREE.IcosahedronGeometry(0.5, 11);
    raw.deleteAttribute("normal");
    raw.deleteAttribute("uv");
    g = mergeVertices(raw, 1e-4);
    raw.dispose();
    const position = g.getAttribute("position") as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    const a = seeded(seed) * 9;
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i);
      const n =
        Math.sin(v.x * 8 + a) * Math.cos(v.y * 7 + a * 1.7) * 0.04 +
        Math.sin(v.y * 19 + v.z * 15 + a) * Math.cos(v.x * 17 - a) * 0.03 +
        Math.sin(v.x * 37 - v.z * 41 + a * 2.1) * Math.cos(v.y * 39 + v.x * 23 + a) * 0.04;
      v.multiplyScalar(1 + n * 1.6);
      position.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    lumps.set(seed, g);
  }
  return g;
}

/** Laubbaum: schlanker Stamm mit Ästen, Krone aus mehreren Ballen. Höhe bei Maßstab 1 rund 5,4 m. */
export function drawTree(
  b: ModelBuilder,
  position: V3,
  scale: number,
  seed: number,
  mats: { trunk: THREE.Material; crown: THREE.Material; crownDark: THREE.Material },
) {
  b.at(
    position,
    seeded(seed) * Math.PI * 2,
    () => {
      b.limb([0, 0, 0], [0.04, 2.3, 0], 0.11, 0.07, mats.trunk);
      b.limb([0.03, 1.7, 0], [0.75, 2.9, 0.2], 0.05, 0.03, mats.trunk);
      b.limb([0.03, 1.9, 0], [-0.7, 3.0, -0.25], 0.05, 0.03, mats.trunk);
      b.limb([0.04, 2.2, 0], [0.1, 3.4, -0.1], 0.06, 0.03, mats.trunk);
      const crown: [V3, V3, boolean][] = [
        [[0.05, 3.75, 0], [2.7, 2.6, 2.6], false],
        [[0.85, 3.15, 0.35], [1.8, 1.5, 1.7], true],
        [[-0.85, 3.25, -0.2], [1.9, 1.6, 1.8], false],
        [[0.1, 3.05, -0.85], [1.7, 1.4, 1.6], true],
        [[-0.2, 3.1, 0.85], [1.7, 1.4, 1.6], false],
        [[0.25, 4.65, 0.1], [1.7, 1.5, 1.7], false],
      ];
      crown.forEach(([p, s, dark], i) => b.add(foliageGeometry((seed + i) % 5), dark ? mats.crownDark : mats.crown, p, s, { r: [0, i * 1.3, i * 0.5] }));
    },
    scale,
  );
}

/** Kleiner Strauch aus zwei Ballen. */
export function drawShrub(b: ModelBuilder, position: V3, size: number, seed: number, crown: THREE.Material, crownDark: THREE.Material) {
  b.add(foliageGeometry(seed % 5), crown, [position[0], position[1] + size * 0.4, position[2]], [size, size * 0.85, size]);
  b.add(foliageGeometry((seed + 2) % 5), crownDark, [position[0] + size * 0.4, position[1] + size * 0.28, position[2] + size * 0.15], [size * 0.7, size * 0.6, size * 0.7]);
}
