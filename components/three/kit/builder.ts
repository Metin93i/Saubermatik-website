import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { V3 } from "../scene-types";
import { roundedBox, unitBox, unitCylinder, unitSphere } from "./geo";

type PartOptions = {
  /** Drehung in Radiant. */
  r?: V3;
  cast?: boolean;
  receive?: boolean;
};

type Bucket = { material: THREE.Material; cast: boolean; receive: boolean; geometries: THREE.BufferGeometry[] };

const UP = new THREE.Vector3(0, 1, 0);

/**
 * Sammelt viele feste Teile und verschmilzt sie je Material zu einem Netz.
 * So besteht ein Gebäude aus rund zwanzig statt aus mehreren hundert Zeichenaufrufen.
 * Bewegte Teile bekommen einen eigenen Builder und damit eine eigene Gruppe.
 */
export class ModelBuilder {
  private readonly buckets = new Map<string, Bucket>();
  private readonly matrix = new THREE.Matrix4();
  private readonly quaternion = new THREE.Quaternion();
  private readonly position = new THREE.Vector3();
  private readonly size = new THREE.Vector3();
  /** Versatz für zusammengehörige Teile (siehe `at`). */
  private readonly origin = new THREE.Matrix4();

  /** Führt `draw` in einem verschobenen und gedrehten Koordinatensystem aus. Eine Zahl dreht um die Hochachse. */
  at(position: V3, rotation: number | V3, draw: () => void, scale = 1): this {
    const before = this.origin.clone();
    const euler = typeof rotation === "number" ? new THREE.Euler(0, rotation, 0) : new THREE.Euler(...rotation);
    const local = new THREE.Matrix4().compose(
      new THREE.Vector3(...position),
      new THREE.Quaternion().setFromEuler(euler),
      new THREE.Vector3(scale, scale, scale),
    );
    this.origin.multiply(local);
    draw();
    this.origin.copy(before);
    return this;
  }

  /** Fügt eine beliebige Geometrie hinzu. Die Vorlage bleibt unverändert. */
  add(geometry: THREE.BufferGeometry, material: THREE.Material, position: V3 = [0, 0, 0], scale: V3 = [1, 1, 1], options: PartOptions = {}): this {
    const { r, cast = true, receive = true } = options;
    this.quaternion.identity();
    if (r) this.quaternion.setFromEuler(new THREE.Euler(r[0], r[1], r[2]));
    this.matrix.compose(this.position.set(...position), this.quaternion, this.size.set(...scale));
    return this.push(geometry, material, this.matrix, cast, receive);
  }

  /** Quader: Größe (Breite, Höhe, Tiefe), Position der Mitte. */
  box(size: V3, position: V3, material: THREE.Material, options?: PartOptions): this {
    return this.add(unitBox(), material, position, size, options);
  }

  /** Quader mit runden Kanten. */
  rbox(size: V3, position: V3, material: THREE.Material, radius: number, options?: PartOptions): this {
    return this.add(roundedBox(size[0], size[1], size[2], radius), material, position, [1, 1, 1], options);
  }

  /** Zylinder: Durchmesser und Höhe. */
  cyl(diameter: number, height: number, position: V3, material: THREE.Material, options?: PartOptions): this {
    return this.add(unitCylinder(), material, position, [diameter, height, diameter], options);
  }

  sphere(size: V3, position: V3, material: THREE.Material, options?: PartOptions): this {
    return this.add(unitSphere(), material, position, size, options);
  }

  /** Verjüngter Stab zwischen zwei Punkten, zum Beispiel Arme, Beine und Stiele. */
  limb(from: V3, to: V3, radiusFrom: number, radiusTo: number, material: THREE.Material, options: PartOptions = {}): this {
    const a = new THREE.Vector3(...from);
    const direction = new THREE.Vector3(...to).sub(a);
    const length = direction.length();
    const geometry = new THREE.CylinderGeometry(radiusTo, radiusFrom, length, 12);
    this.quaternion.setFromUnitVectors(UP, direction.clone().normalize());
    this.matrix.compose(a.addScaledVector(direction, 0.5), this.quaternion, this.size.set(1, 1, 1));
    this.push(geometry, material, this.matrix, options.cast ?? true, options.receive ?? true);
    geometry.dispose();
    return this;
  }

  /** Baut die Gruppe. Danach ist der Builder leer. */
  build(): THREE.Group {
    const group = new THREE.Group();
    for (const { material, cast, receive, geometries } of this.buckets.values()) {
      const merged = mergeGeometries(geometries);
      for (const g of geometries) g.dispose();
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, material);
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
      group.add(mesh);
    }
    this.buckets.clear();
    return group;
  }

  private push(source: THREE.BufferGeometry, material: THREE.Material, local: THREE.Matrix4, cast: boolean, receive: boolean): this {
    const geometry = source.index ? source.toNonIndexed() : source.clone();
    // Die Modelle haben keine Bild-Texturen. Ort und Normale genügen.
    for (const name of Object.keys(geometry.attributes)) {
      if (name !== "position" && name !== "normal") geometry.deleteAttribute(name);
    }
    geometry.applyMatrix4(new THREE.Matrix4().multiplyMatrices(this.origin, local));
    const key = `${material.uuid}|${cast}|${receive}`;
    let bucket = this.buckets.get(key);
    if (!bucket) {
      bucket = { material, cast, receive, geometries: [] };
      this.buckets.set(key, bucket);
    }
    bucket.geometries.push(geometry);
    return this;
  }
}

/** Baut ein Modell in einem Schritt. */
export function buildModel(draw: (b: ModelBuilder) => void): THREE.Group {
  const builder = new ModelBuilder();
  draw(builder);
  return builder.build();
}

/** Gibt die Netze einer mit `buildModel` gebauten Gruppe frei. Die Materialien bleiben. */
export function disposeModel(group: THREE.Object3D) {
  group.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).geometry.dispose();
  });
}

export type Opening = { x: number; y: number; w: number; h: number };

/**
 * Wandscheibe mit echten Öffnungen. Vorderseite bei z = 0, die Wand reicht nach hinten.
 * Ursprung unten in der Mitte. `x` und `y` einer Öffnung sind Mitte und Unterkante.
 */
export function wallGeometry(width: number, height: number, depth: number, openings: readonly Opening[]): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(width / 2, height);
  shape.lineTo(-width / 2, height);
  shape.closePath();
  for (const o of openings) {
    const hole = new THREE.Path();
    hole.moveTo(o.x - o.w / 2, o.y);
    hole.lineTo(o.x - o.w / 2, o.y + o.h);
    hole.lineTo(o.x + o.w / 2, o.y + o.h);
    hole.lineTo(o.x + o.w / 2, o.y);
    hole.closePath();
    shape.holes.push(hole);
  }
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  geometry.translate(0, 0, -depth);
  return geometry;
}
