import * as THREE from "three";
import type { V3 } from "../scene-types";

/**
 * Lichtumgebung für Spiegelungen auf Glas und Metall: heller Himmel mit Verlauf und zwei Lichtflächen.
 * Es wird keine Datei geladen.
 */
export function buildEnvironment(gl: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(gl);
  const env = new THREE.Scene();

  const sky = new THREE.SphereGeometry(60, 32, 24);
  const position = sky.getAttribute("position") as THREE.BufferAttribute;
  const colors = new Float32Array(position.count * 3);
  const zenith = new THREE.Color("#8ea9bb");
  const horizon = new THREE.Color("#f4f6f6");
  const ground = new THREE.Color("#c9cecd");
  const c = new THREE.Color();
  for (let i = 0; i < position.count; i++) {
    const h = position.getY(i) / 60;
    if (h >= 0) c.copy(horizon).lerp(zenith, Math.pow(h, 0.6));
    else c.copy(horizon).lerp(ground, Math.min(1, -h * 5));
    colors.set([c.r, c.g, c.b], i * 3);
  }
  sky.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  env.add(new THREE.Mesh(sky, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));

  const panel = (color: string, strength: number, at: V3, size: [number, number]) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(strength), side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size[0], size[1]), material);
    mesh.position.set(at[0], at[1], at[2]);
    mesh.lookAt(0, 0, 0);
    env.add(mesh);
  };
  panel("#ffffff", 4.5, [-14, 26, 14], [22, 16]);
  panel("#fff3e6", 1.5, [34, 10, 6], [16, 18]);

  const texture = pmrem.fromScene(env, 0.02).texture;
  env.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.isMesh) {
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    }
  });
  pmrem.dispose();
  return texture;
}
