import * as THREE from "three";

const UP = new THREE.Vector3(0, 1, 0);
const dir = new THREE.Vector3();

/**
 * Legt einen Einheitszylinder (oder Einheitsquader) als Stange zwischen zwei Punkte.
 * Praktisch für Stiele, Teleskopstangen und Leitern, die einer Bewegung folgen.
 */
export function aimBetween(obj: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3, thickness: number) {
  dir.subVectors(to, from);
  const length = dir.length();
  obj.position.copy(from).addScaledVector(dir, 0.5);
  obj.quaternion.setFromUnitVectors(UP, dir.normalize());
  obj.scale.set(thickness, length, thickness);
}
