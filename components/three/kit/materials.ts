import * as THREE from "three";
import { PAL } from "./palette";

export type KitMaterials = ReturnType<typeof createMaterials>;

export function matte(color: string, roughness = 0.94, metalness = 0): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function createMaterials() {
  return {
    /** Modellbaukarton: Wände, Decken, Möbel. */
    board: matte(PAL.board),
    boardWarm: matte(PAL.boardWarm),
    /** Grundplatte und Gelände. */
    base: matte(PAL.base, 0.96),
    path: matte(PAL.path, 0.96),
    street: matte(PAL.street, 0.96),
    /** Anthrazit für Rahmen, Geländer, Technik. */
    frame: matte(PAL.frame, 0.6, 0.1),
    alu: matte(PAL.alu, 0.42, 0.55),
    /** Massives Glas (Fensterfüllung vor Wand). */
    glassSolid: new THREE.MeshPhysicalMaterial({ color: PAL.glass, roughness: 0.12, metalness: 0.25, envMapIntensity: 1.5 }),
    /** Durchsichtiges Glas (Treppenturm, Scheiben). */
    glassClear: new THREE.MeshPhysicalMaterial({
      color: PAL.glassLight,
      transparent: true,
      opacity: 0.3,
      roughness: 0.04,
      metalness: 0.35,
      envMapIntensity: 1.6,
      depthWrite: false,
    }),
    /** Saubermatik bei der Arbeit. */
    orange: matte(PAL.orange, 0.66),
    lawn: matte(PAL.lawn, 1),
    lawnLight: matte(PAL.lawnLight, 1),
    crown: matte(PAL.crown, 1),
    crownDark: matte(PAL.crownDark, 1),
    /** SecureOps. */
    blue: matte(PAL.blue, 0.55),
    snow: matte(PAL.snow, 0.88),
    dust: matte(PAL.dust, 1),
  };
}

let cache: KitMaterials | null = null;

/** Geteilte Materialien. Nur im Browser aufrufen (innerhalb der Canvas). */
export function kitMaterials(): KitMaterials {
  if (!cache) cache = createMaterials();
  return cache;
}

/** Löst die geteilten Materialien vom Renderer. Der nächste lädt sie von selbst neu. */
export function gibMaterialienFrei() {
  if (cache) for (const m of Object.values(cache)) m.dispose();
}
