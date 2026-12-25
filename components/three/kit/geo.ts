import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

let box: THREE.BoxGeometry | null = null;
let cyl: THREE.CylinderGeometry | null = null;
let sphere: THREE.SphereGeometry | null = null;
const rounded = new Map<string, RoundedBoxGeometry>();

/** Einheitswürfel 1×1×1, wird über scale in Form gebracht. */
export function unitBox() {
  return (box ??= new THREE.BoxGeometry(1, 1, 1));
}

/** Einheitszylinder: Durchmesser 1, Höhe 1. */
export function unitCylinder() {
  return (cyl ??= new THREE.CylinderGeometry(0.5, 0.5, 1, 40));
}

export function unitSphere() {
  return (sphere ??= new THREE.SphereGeometry(0.5, 28, 20));
}

/** Löst die geteilten Formen vom Renderer. Der nächste lädt sie von selbst neu. */
export function gibFormenFrei() {
  for (const g of [box, cyl, sphere]) g?.dispose();
}

/** Quader mit echten runden Kanten. Wird je Maß einmal gebaut und geteilt. */
export function roundedBox(w: number, h: number, d: number, radius: number, segments = 3) {
  const key = `${w}|${h}|${d}|${radius}|${segments}`;
  let g = rounded.get(key);
  if (!g) {
    g = new RoundedBoxGeometry(w, h, d, segments, radius);
    rounded.set(key, g);
  }
  return g;
}
