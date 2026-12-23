"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { aimBetween } from "../kit/aim";
import { buildModel, disposeModel } from "../kit/builder";
import { drawFigure } from "../kit/figure";
import { unitBox, unitCylinder } from "../kit/geo";
import { createGroundAo } from "../kit/groundAo";
import { kitMaterials, matte } from "../kit/materials";
import { PAL } from "../kit/palette";
import type { SceneConfig, SceneProps, V3 } from "../scene-types";
import { OBJEKT_BEATS, type ObjektBeat } from "../scenes";
import { drawBody, drawRoof, drawTower } from "./objekt/building";
import { BODY, FLOORS, LAWN, PLATE, RAFFSTORES, ROOF_Y, SIDEWALK, TOWER } from "./objekt/layout";
import { drawOfficeFurniture, drawOfficeRooms, drawTrolley } from "./objekt/office";
import { drawCar, drawFurniture, drawGround, drawHill, drawPlants } from "./objekt/site";

/** Kamera als Umlaufbahn: Blickpunkt, Drehung, Neigung (Grad) und Abstand (Meter). */
export type Orbit = { target: V3; yaw: number; pitch: number; distance: number };

/** Aufbau einer Nahansicht. Nur für Standbilder, siehe ObjektStill.tsx. */
export type StillSetup = {
  /** Station, deren Stimmung gilt (Winter, offenes Dach, orange Bereiche). */
  beat: ObjektBeat;
  view: Orbit;
  /** Welche Person zu sehen ist und wo. Ohne Angabe wie an der Station. `tip`: Wo die Bürste an der Stange ansetzt. */
  worker?: { kind: "mop" | null; position?: V3; rotation?: number } | { kind: "pole"; position: V3; rotation: number; tip: V3 };
  keepRoof?: boolean;
  plainSlats?: boolean;
  plainTower?: boolean;
  empty?: boolean;
  /** Weitere Teile, zum Beispiel Mülltonnen. */
  extra?: THREE.Group;
};

const VIEWS: Record<ObjektBeat, Orbit> = {
  ueberblick: { target: [-0.7, 2.9, 2.2], yaw: 36, pitch: 24, distance: 65.5 },
  glas: { target: [-4.4, 5.9, 4.4], yaw: -24, pitch: 9, distance: 40 },
  innen: { target: [1.3, 7.2, 0.2], yaw: 28, pitch: 50, distance: 42 },
  gruen: { target: [9.3, 2.0, 1.4], yaw: 43, pitch: 21, distance: 34 },
  winter: { target: [-1.9, 1.5, 7.9], yaw: 42, pitch: 14, distance: 25 },
  melden: { target: [-4.6, 1.75, 5.0], yaw: 21, pitch: 6, distance: 14 },
};

const INDEX = Object.fromEntries(OBJEKT_BEATS.map((b, i) => [b, i])) as Record<ObjektBeat, number>;
const LAST = OBJEKT_BEATS.length - 1;

const ease = (x: number) => x * x * (3 - 2 * x);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const wrap = (x: number) => ((x % 1) + 1) % 1;

/** Wie stark eine Station gerade aktiv ist (0..1), abhängig vom Scroll-Fortschritt. */
function weight(progress: number, beat: ObjektBeat) {
  return ease(clamp01(1 - Math.abs(progress - INDEX[beat])));
}

function orbitPosition(o: Orbit, out: THREE.Vector3) {
  const yaw = (o.yaw * Math.PI) / 180;
  const pitch = (o.pitch * Math.PI) / 180;
  const c = Math.cos(pitch);
  return out.set(o.target[0] + Math.sin(yaw) * c * o.distance, o.target[1] + Math.sin(pitch) * o.distance, o.target[2] + Math.cos(yaw) * c * o.distance);
}

const C = {
  orange: new THREE.Color(PAL.orange),
  frame: new THREE.Color(PAL.frame),
  slat: new THREE.Color("#adb4b8"),
  board: new THREE.Color(PAL.board),
  base: new THREE.Color(PAL.base),
  path: new THREE.Color(PAL.path),
  street: new THREE.Color(PAL.street),
  terrain: new THREE.Color("#e9eae7"),
  lawn: new THREE.Color(PAL.lawn),
  lawnLight: new THREE.Color(PAL.lawnLight),
  crown: new THREE.Color(PAL.crown),
  crownDark: new THREE.Color(PAL.crownDark),
  paint: new THREE.Color("#eceded"),
  snow: new THREE.Color("#fbfcfd"),
  frost: new THREE.Color("#eef2f2"),
  wet: new THREE.Color("#a4adb1"),
  wetStreet: new THREE.Color("#8d979c"),
  winterBase: new THREE.Color("#d3dade"),
};

/** Alle festen Teile des Modells. Wird einmal je Canvas gebaut. */
function createModel() {
  const M = kitMaterials();
  const ao = createGroundAo({ minX: PLATE.x0, minZ: PLATE.z0, width: PLATE.x1 - PLATE.x0, depth: PLATE.z1 - PLATE.z0 });
  // Diese Flächen wechseln ihre Farbe mit der Station. Darum eigene Materialien.
  const Z = {
    mullion: M.frame.clone(),
    step: M.board.clone(),
    slat: matte("#adb4b8", 0.62),
    plate: ao.apply(matte(PAL.base, 0.96)),
    path: ao.apply(matte(PAL.path, 0.96)),
    street: ao.apply(matte(PAL.street, 0.96)),
    lawn: ao.apply(matte(PAL.lawn, 1)),
    lawnLight: ao.apply(matte(PAL.lawnLight, 1)),
    terrain: matte("#e9eae7", 0.96),
    crown: matte(PAL.crown, 1),
    crownDark: matte(PAL.crownDark, 1),
    paint: matte("#eceded", 0.5),
    snowCap: new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.9, transparent: true, opacity: 0 }),
    ring: new THREE.MeshBasicMaterial({ color: PAL.blue, transparent: true, opacity: 0, depthWrite: false }),
  };

  const ground = buildModel((b) => drawGround(b, M, Z));
  const building = buildModel((b) => {
    drawBody(b, M);
    drawTower(b, M, Z);
  });
  const roof = buildModel((b) => drawRoof(b, M));
  const furniture = buildModel((b) => drawOfficeFurniture(b, M));
  const office = buildModel((b) => {
    drawOfficeRooms(b, M);
    b.at([2.45, FLOORS[2], -1.0], 0.35, () => drawTrolley(b, M));
  });
  const site = buildModel((b) => {
    drawHill(b, Z.terrain);
    drawPlants(b, M, Z);
    drawFurniture(b, M);
    b.at([-10.9, 0.06, 4.0], Math.PI / 2, () => drawCar(b, M, Z.paint));
  });

  // Schneehauben: liegen immer da, sichtbar nur im Winter.
  const caps = buildModel((b) => {
    const cap = { cast: false, receive: true };
    b.rbox([BODY.width - 0.56, 0.2, BODY.depth - 0.56], [BODY.cx, ROOF_Y + 0.32, 0], Z.snowCap, 0.06, cap);
    b.rbox([TOWER.x1 - TOWER.x0 + 0.28, 0.17, TOWER.z1 - TOWER.z0 + 0.28], [(TOWER.x0 + TOWER.x1) / 2, TOWER.height + 0.31, (TOWER.z0 + TOWER.z1) / 2], Z.snowCap, 0.06, cap);
    b.rbox([TOWER.x1 - TOWER.x0 + 0.72, 0.15, 1.76], [(TOWER.x0 + TOWER.x1) / 2, 2.98, TOWER.z1 + 0.86], Z.snowCap, 0.05, cap);
    b.rbox([7.44, 0.15, 0.66], [4.3, 0.86, 6.95], Z.snowCap, 0.06, cap);
    b.rbox([2.74, 0.15, 0.64], [11.8, 1.08, -2.5], Z.snowCap, 0.06, cap);
    b.rbox([1.4, 0.13, 1.8], [-10.9, 1.66, 4.72], Z.snowCap, 0.06, cap);
    b.rbox([1.06, 0.12, 0.4], [TOWER.x0 - 0.55, 1.67, 6.15], Z.snowCap, 0.05, cap);
    b.rbox([BODY.width - 0.86, 0.11, 0.92], [BODY.cx, FLOORS[0] + 3.09, BODY.z1 + 0.42], Z.snowCap, 0.04, cap);
  });

  // Bewegte Figuren. Es ist immer dieselbe Person im Einsatz, darum ist nie mehr als eine zu sehen.
  const worker = {
    pole: buildModel((b) => drawFigure(b, M, "stange", { worker: true })),
    mop: buildModel((b) => {
      drawFigure(b, M, "schieben", { worker: true });
      b.limb([0.02, 1.16, 0.3], [0.02, 0.05, 1.05], 0.016, 0.016, M.alu);
      b.box([0.56, 0.035, 0.15], [0.02, 0.03, 1.06], M.orange);
    }),
    mower: buildModel((b) => {
      drawFigure(b, M, "schieben", { worker: true });
      for (const x of [-0.2, 0.2]) b.limb([x, 0.99, 0.44], [x * 0.9, 0.3, 1.05], 0.016, 0.016, M.frame);
      b.box([0.44, 0.03, 0.03], [0, 0.99, 0.44], M.frame);
      b.rbox([0.56, 0.2, 0.78], [0, 0.22, 1.36], M.orange, 0.06);
      b.rbox([0.3, 0.18, 0.3], [0, 0.4, 1.42], M.frame, 0.05);
      b.rbox([0.4, 0.3, 0.34], [0, 0.3, 0.94], M.frame, 0.08);
      for (const x of [-0.31, 0.31]) for (const z of [1.08, 1.66]) b.cyl(0.24, 0.07, [x, 0.12, z], M.frame, { r: [0, 0, Math.PI / 2] });
    }),
    shovel: buildModel((b) => {
      drawFigure(b, M, "schieben", { worker: true });
      b.limb([0, 0.99, 0.4], [0, 0.2, 1.24], 0.018, 0.018, M.alu);
      b.box([0.3, 0.03, 0.03], [0, 0.99, 0.4], M.frame);
      b.box([0.86, 0.38, 0.04], [0, 0.2, 1.3], M.orange, { r: [-0.28, 0, 0] });
      b.box([0.86, 0.05, 0.16], [0, 0.03, 1.33], M.orange);
    }),
  };

  // Schild mit Melde-QR und eine Person, die den Code scannt.
  const plaque = buildModel((b) => {
    const s = { cast: false };
    b.rbox([0.46, 0.62, 0.035], [0, 0, 0.018], M.blue, 0.012);
    b.box([0.34, 0.34, 0.006], [0, 0.06, 0.038], M.board, s);
    const cell = 0.3 / 11;
    const finder = (cx: number, cy: number) => {
      b.box([cell * 3, cell * 3, 0.004], [cx, cy, 0.042], M.frame, s);
      b.box([cell * 1.9, cell * 1.9, 0.004], [cx, cy, 0.0445], M.board, s);
      b.box([cell, cell, 0.004], [cx, cy, 0.047], M.frame, s);
    };
    finder(-cell * 4, 0.06 + cell * 4);
    finder(cell * 4, 0.06 + cell * 4);
    finder(-cell * 4, 0.06 - cell * 4);
    // Angedeutetes Muster. Es ist bewusst kein echter, lesbarer Code.
    for (let i = 0; i < 11; i++) {
      for (let j = 0; j < 11; j++) {
        const corner = (i < 4 && j < 4) || (i > 6 && j < 4) || (i < 4 && j > 6);
        if (corner || (i * 7 + j * 5 + ((i * j) % 3)) % 2 === 0) continue;
        b.box([cell, cell, 0.004], [(i - 5) * cell, 0.06 + (5 - j) * cell, 0.042], M.frame, s);
      }
    }
    b.box([0.26, 0.022, 0.004], [0, -0.19, 0.038], M.board, s);
    b.box([0.18, 0.022, 0.004], [0, -0.235, 0.038], M.board, s);
  });
  const visitor = buildModel((b) => {
    drawFigure(b, M, "handy");
    b.rbox([0.085, 0.165, 0.014], [0.19, 1.49, 0.41], M.frame, 0.006, { r: [-0.3, 0, 0] });
  });

  return { M, Z, ao, ground, building, roof, office, furniture, site, caps, worker, plaque, visitor };
}

const DUMMY = new THREE.Object3D();
const SLAT_PITCH = 0.125;

/** Lamellen aller Raffstore als ein Instanz-Netz. `tilt` liefert den Kippwinkel. */
function RaffstoreField({ material, tilt }: { material: THREE.Material; tilt: () => number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const last = useRef(Number.NaN);
  const slats = useMemo(
    () =>
      RAFFSTORES.flatMap((w) => {
        const length = w.height * w.drop;
        const count = Math.floor(length / SLAT_PITCH);
        return Array.from({ length: count }, (_, i) => ({ window: w, y: w.p[1] - (i + 0.5) * SLAT_PITCH, last: i === count - 1 }));
      }),
    [],
  );
  const write = (angle: number) => {
    const mesh = ref.current;
    if (!mesh) return;
    slats.forEach((s, i) => {
      DUMMY.position.set(s.window.p[0], s.y, s.window.p[2]);
      DUMMY.rotation.set(0, s.window.rotationY, 0);
      DUMMY.rotateX(s.last ? 0 : angle);
      DUMMY.scale.set(s.window.width, s.last ? 0.04 : 0.012, SLAT_PITCH * 0.96);
      DUMMY.updateMatrix();
      mesh.setMatrixAt(i, DUMMY.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(() => {
    last.current = tilt();
    write(last.current);
    // Die Lamellen sind fest. Es zählt nur der erste Aufbau.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useFrame(() => {
    const a = tilt();
    if (Math.abs(a - last.current) < 0.003) return;
    last.current = a;
    write(a);
  });
  return <instancedMesh ref={ref} args={[unitBox(), material, slats.length]} frustumCulled={false} />;
}

const SNOW_COLUMNS = 90;
const SNOW_LANES = 2;
const SNOW_HEIGHT = 0.2;
/** Dauer einer Runde: auf der einen Spur hin, auf der anderen zurück. */
const SHOVEL_ROUND = 28;
/** Im Standbild ist die Person auf dem Rückweg. Vorn ist der Weg schon frei. */
const SHOVEL_START = 0.72;
/** Strecke vor dem Eingang. So bleibt die Person auf jeder Bildschirmbreite im Bild. */
const SHOVEL_X0 = -10.2;
const SHOVEL_X1 = 4.4;

/**
 * Schneedecke auf dem Gehweg. Wo geräumt wurde, ist der Weg frei und schneit langsam wieder zu.
 * Höhe je Spalte = Zeit seit dem letzten Räumen. Neben der Strecke bleibt der Schnee liegen.
 */
function SnowPath({ material, phase, amount }: { material: THREE.Material; phase: () => number; amount: () => number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const lane = (SIDEWALK.z1 - SIDEWALK.z0 - 0.1) / SNOW_LANES;
  const width = (PLATE.x1 - PLATE.x0 - 0.04) / SNOW_COLUMNS;
  const write = () => {
    const mesh = ref.current;
    if (!mesh) return;
    const u = phase();
    const a = amount();
    let n = 0;
    for (let l = 0; l < SNOW_LANES; l++) {
      for (let i = 0; i < SNOW_COLUMNS; i++) {
        const x = PLATE.x0 + 0.02 + (i + 0.5) * width;
        const along = clamp01((x - SHOVEL_X0) / (SHOVEL_X1 - SHOVEL_X0));
        const passed = l === 0 ? along * 0.5 : 0.5 + (1 - along) * 0.5;
        const since = wrap(u - passed);
        const beside = x < SHOVEL_X0 || x > SHOVEL_X1;
        const h = SNOW_HEIGHT * (beside ? 1 : ease(clamp01((since - 0.24) / 0.6))) * (0.94 + 0.06 * Math.sin(i * 1.7 + l * 2));
        // Geräumt heißt: Der nasse Weg ist zu sehen. Die leere Spalte liegt dann knapp unter der Oberfläche.
        DUMMY.position.set(x, SIDEWALK.y + (h * a) / 2 - (h < 0.004 ? 0.02 : 0), SIDEWALK.z1 - 0.05 - (l + 0.5) * lane);
        DUMMY.rotation.set(0, 0, 0);
        DUMMY.scale.set(width * 1.002, Math.max(0.0001, h * a), lane);
        DUMMY.updateMatrix();
        mesh.setMatrixAt(n, DUMMY.matrix);
        n += 1;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  useLayoutEffect(() => {
    write();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useFrame(() => {
    const mesh = ref.current;
    if (!mesh) return;
    mesh.visible = amount() > 0.01;
    if (mesh.visible) write();
  });
  return <instancedMesh ref={ref} args={[unitBox(), material, SNOW_COLUMNS * SNOW_LANES]} receiveShadow castShadow={false} frustumCulled={false} />;
}

/** Schneeflocken als Punkte. Fallen nur, wenn der Winter aktiv ist. */
function Snowfall({ strength }: { strength: React.RefObject<number> }) {
  const ref = useRef<THREE.Points>(null);
  const count = 360;
  const top = 14;
  const { geometry, speeds, material } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sp = new Float32Array(count);
    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < count; i++) {
      pos[i * 3] = PLATE.x0 + rnd() * (PLATE.x1 - PLATE.x0);
      pos[i * 3 + 1] = rnd() * top;
      pos[i * 3 + 2] = -4 + rnd() * (PLATE.z1 + 4);
      sp[i] = 0.55 + rnd() * 0.6;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    // Runde Flocke statt Quadrat
    const size = 32;
    const data = new Uint8Array(size * size * 4);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const d = Math.hypot(x - size / 2 + 0.5, y - size / 2 + 0.5) / (size / 2);
        const a = Math.round(255 * ease(clamp01((1 - d) * 1.6)));
        data.set([255, 255, 255, a], (y * size + x) * 4);
      }
    }
    const map = new THREE.DataTexture(data, size, size);
    map.needsUpdate = true;
    const m = new THREE.PointsMaterial({ color: "#ffffff", size: 0.2, map, transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true });
    return { geometry: g, speeds: sp, material: m };
  }, []);
  useEffect(
    () => () => {
      geometry.dispose();
      material.map?.dispose();
      material.dispose();
    },
    [geometry, material],
  );
  useFrame(({ clock }, delta) => {
    const s = strength.current ?? 0;
    material.opacity = s * 0.95;
    if (ref.current) ref.current.visible = s > 0.02;
    if (s <= 0.02) return;
    const dt = Math.min(delta, 0.1);
    const attr = geometry.getAttribute("position") as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const t = clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] -= speeds[i] * dt * 1.5;
      arr[i * 3] += Math.sin(t * 0.6 + i) * dt * 0.12;
      if (arr[i * 3 + 1] < 0.1) arr[i * 3 + 1] = top;
    }
    attr.needsUpdate = true;
  });
  return <points ref={ref} geometry={geometry} material={material} frustumCulled={false} />;
}

export default function ObjektScene({ progress, pointer, still }: SceneProps & { still?: StillSetup }) {
  const gl = useThree((s) => s.gl);
  const camera = useThree((s) => s.camera);
  const model = useMemo(() => createModel(), []);
  const { M, Z, ao } = model;

  const root = useRef<THREE.Group>(null);
  const polePerson = useRef<THREE.Group>(null);
  const pole = useRef<THREE.Mesh>(null);
  const brush = useRef<THREE.Group>(null);
  const mopPerson = useRef<THREE.Group>(null);
  const mowerPerson = useRef<THREE.Group>(null);
  const shovelPerson = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);

  const winter = useRef(0);
  const shovelPhase = useRef(SHOVEL_START);
  const slatTilt = useRef(0.85);
  const started = useRef(false);
  const now = useRef<{ target: THREE.Vector3; yaw: number; pitch: number; distance: number }>({
    target: new THREE.Vector3(...VIEWS.ueberblick.target),
    yaw: VIEWS.ueberblick.yaw,
    pitch: VIEWS.ueberblick.pitch,
    distance: VIEWS.ueberblick.distance,
  });
  const hand = useMemo(() => new THREE.Vector3(-7.25, 1.22, 8.35), []);
  const tip = useMemo(() => new THREE.Vector3(), []);
  const snowMaterial = M.snow;

  useEffect(() => {
    ao.render(gl, still?.extra ? [model.building, model.site, still.extra] : [model.building, model.site]);
    return () => ao.dispose();
  }, [ao, gl, model, still]);

  useEffect(
    () => () => {
      for (const g of [model.ground, model.building, model.roof, model.office, model.furniture, model.site, model.caps, model.plaque, model.visitor, ...Object.values(model.worker)]) disposeModel(g);
      for (const m of Object.values(model.Z)) m.dispose();
    },
    [model],
  );

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    const p = still ? INDEX[still.beat] : Math.min(LAST, Math.max(0, progress?.current ?? 0));
    // Erstes Bild und Standbild (Zeit steht): Kamera sofort an die Station setzen.
    const snap = !started.current || delta === 0;
    started.current = true;
    const k = snap ? 1 : 1 - Math.exp(-Math.min(delta, 0.1) * 3.4);

    // Kamera: auf einer Umlaufbahn von Station zu Station, dann weich nachführen.
    const i0 = Math.min(LAST, Math.floor(p));
    const i1 = Math.min(LAST, i0 + 1);
    const f = ease(clamp01(p - i0));
    const a = still?.view ?? VIEWS[OBJEKT_BEATS[i0]];
    const b = still?.view ?? VIEWS[OBJEKT_BEATS[i1]];
    const cam = now.current;
    cam.target.x = mix(cam.target.x, mix(a.target[0], b.target[0], f), k);
    cam.target.y = mix(cam.target.y, mix(a.target[1], b.target[1], f), k);
    cam.target.z = mix(cam.target.z, mix(a.target[2], b.target[2], f), k);
    cam.yaw = mix(cam.yaw, mix(a.yaw, b.yaw, f) + (pointer?.current?.x ?? 0) * 2.2, k);
    cam.pitch = mix(cam.pitch, mix(a.pitch, b.pitch, f) + (pointer?.current?.y ?? 0) * 1.1, k);
    cam.distance = mix(cam.distance, mix(a.distance, b.distance, f), k);
    orbitPosition({ target: [cam.target.x, cam.target.y, cam.target.z], yaw: cam.yaw, pitch: cam.pitch, distance: cam.distance }, camera.position);
    camera.lookAt(cam.target);

    const wStart = weight(p, "ueberblick");
    const wGlas = weight(p, "glas");
    const wInnen = weight(p, "innen");
    const wWinter = weight(p, "winter");
    const wMelden = weight(p, "melden");

    // Ganz ruhige Drehung im Überblick.
    if (root.current) root.current.rotation.y = Math.sin(t * 0.12) * 0.05 * wStart;

    // Bereiche färben sich orange, wenn dort gearbeitet wird.
    Z.mullion.color.copy(C.frame).lerp(C.orange, still?.plainTower ? 0 : wGlas * 0.94);
    Z.slat.color.copy(C.slat).lerp(C.orange, still?.plainSlats ? 0 : wGlas * 0.95);
    Z.step.color.copy(C.board).lerp(C.orange, wInnen * 0.92);

    // Winter: Rasen, Hang und Kronen werden weiß, Weg und Straße dunkler und nass.
    Z.lawn.color.copy(C.lawn).lerp(C.snow, wWinter);
    Z.lawnLight.color.copy(C.lawnLight).lerp(C.snow, wWinter);
    Z.terrain.color.copy(C.terrain).lerp(C.snow, wWinter);
    Z.crown.color.copy(C.crown).lerp(C.frost, wWinter * 0.9);
    Z.crownDark.color.copy(C.crownDark).lerp(C.frost, wWinter * 0.78);
    Z.path.color.copy(C.path).lerp(C.wet, wWinter);
    Z.street.color.copy(C.street).lerp(C.wetStreet, wWinter);
    Z.plate.color.copy(C.base).lerp(C.winterBase, wWinter);
    Z.snowCap.opacity = wWinter;
    model.caps.visible = wWinter > 0.01;
    winter.current = wWinter;

    // Raffstore: ruhige Welle, bei "Glas" deutlicher.
    slatTilt.current = 0.95 - (Math.sin(t * 0.6) * 0.5 + 0.5) * (0.1 + wGlas * 0.6);

    // Teleskopstange: Bürste fährt in ruhigen Bahnen über das Glas.
    const outside = p < 1.7 && still?.worker?.kind !== null;
    if (polePerson.current) polePerson.current.visible = outside;
    if (pole.current && brush.current) {
      const down = 0.5 - 0.5 * Math.cos(t * 0.42 + 0.9);
      const x = mix(TOWER.x0 + 0.55, TOWER.x1 - 0.55, 0.5 + 0.46 * Math.sin(t * 0.21 + 0.35));
      const y = mix(9.4, 6.0, down);
      tip.set(x, y, TOWER.z1 + 0.14);
      if (still?.worker?.kind === "pole" && polePerson.current) {
        const { position, rotation } = still.worker;
        polePerson.current.position.set(...position);
        polePerson.current.rotation.y = rotation;
        hand.set(position[0] + Math.sin(rotation) * 0.32, position[1] + 1.16, position[2] + Math.cos(rotation) * 0.32);
        tip.set(...still.worker.tip);
      }
      pole.current.visible = outside;
      brush.current.visible = outside;
      brush.current.position.copy(tip);
      tip.y -= 0.02;
      tip.z += 0.05;
      aimBetween(pole.current, hand, tip, 0.045);
    }

    // Dach hebt ab und gibt das Büro frei.
    const lift = still?.keepRoof ? 0 : ease(wInnen);
    model.furniture.visible = !still?.empty;
    model.roof.position.set(0, lift * 15, -lift * 3);
    if (mopPerson.current) {
      mopPerson.current.visible = wInnen > 0.02;
      mopPerson.current.position.x = 1.15 + Math.sin(t * 0.5) * 0.35;
      mopPerson.current.rotation.y = 0.35 + Math.sin(t * 0.5 + 0.6) * 0.22;
    }

    if (still?.worker?.kind === "mop" && mopPerson.current) {
      mopPerson.current.position.set(...(still.worker.position ?? [0, 0, 0]));
      mopPerson.current.rotation.y = still.worker.rotation ?? 0;
    }

    // Rasenmäher: fährt eine Bahn hin, wendet, fährt zurück.
    if (mowerPerson.current) {
      const u = wrap(t / 30 + 0.13);
      const turn = 0.07;
      const lane = (LAWN.x1 - LAWN.x0) / LAWN.stripes;
      const from = LAWN.z0 + 2.4;
      const to = LAWN.z1 - 1.9;
      const half = u < 0.5 ? u * 2 : (u - 0.5) * 2;
      const drive = clamp01(half / (1 - turn * 2));
      const spin = ease(clamp01((half - (1 - turn * 2)) / (turn * 2)));
      const forward = u < 0.5;
      const xa = LAWN.x0 + lane * 1.5;
      const xb = LAWN.x0 + lane * 2.5;
      mowerPerson.current.visible = p > 2.35 && p < 3.55;
      mowerPerson.current.position.set(forward ? mix(xa, xb, spin) : mix(xb, xa, spin), LAWN.y, forward ? mix(from, to, drive) : mix(to, from, drive));
      mowerPerson.current.rotation.y = forward ? spin * Math.PI : Math.PI + spin * Math.PI;
    }

    // Winterdienst: auf der vorderen Spur hin, auf der hinteren zurück.
    shovelPhase.current = wrap(t / SHOVEL_ROUND + SHOVEL_START);
    if (shovelPerson.current) {
      const u = shovelPhase.current;
      const forward = u < 0.5;
      const along = forward ? u * 2 : 2 - u * 2;
      const laneWidth = (SIDEWALK.z1 - SIDEWALK.z0 - 0.1) / 2;
      const z = SIDEWALK.z1 - 0.05 - (forward ? 0.5 : 1.5) * laneWidth;
      const lead = 1.3;
      shovelPerson.current.visible = wWinter > 0.03;
      shovelPerson.current.position.set(mix(SHOVEL_X0, SHOVEL_X1, along) + (forward ? -lead : lead), SIDEWALK.y, z);
      shovelPerson.current.rotation.y = forward ? Math.PI / 2 : -Math.PI / 2;
    }

    // Die Person mit dem Handy steht nur am Schild, wenn es ums Melden geht.
    model.visitor.visible = p > 4.45;

    // Melde-QR: ruhiger Ring.
    if (ring.current) {
      const phase = wrap(t * 0.45 + 0.35);
      ring.current.scale.setScalar(0.75 + phase * 1.1);
      Z.ring.opacity = (1 - phase) * 0.55 * wMelden;
      ring.current.visible = wMelden > 0.05;
    }
  });

  return (
    <group ref={root} dispose={null}>
      <primitive object={model.ground} />
      <primitive object={model.building} />
      <primitive object={model.roof} />
      <primitive object={model.office} />
      <primitive object={model.furniture} />
      {still?.extra ? <primitive object={still.extra} /> : null}
      <primitive object={model.site} />
      <primitive object={model.caps} />
      <RaffstoreField material={Z.slat} tilt={() => slatTilt.current} />

      {/* Fensterreinigung am Treppenturm */}
      <group ref={polePerson} position={[hand.x, 0.06, hand.z + 0.32]} rotation={[0, Math.PI, 0]}>
        <primitive object={model.worker.pole} />
      </group>
      <mesh ref={pole} geometry={unitCylinder()} material={M.frame} castShadow />
      <group ref={brush}>
        {/* Vor orangen Lamellen wäre eine orange Bürste nicht zu sehen. */}
        <mesh geometry={unitBox()} material={still?.worker?.kind === "pole" ? M.frame : M.orange} scale={[0.62, 0.13, 0.16]} castShadow />
        <mesh geometry={unitBox()} material={M.board} scale={[0.6, 0.12, 0.07]} position={[0, 0, -0.1]} />
      </group>

      {/* Reinigung im Büro */}
      <group ref={mopPerson} position={[1.15, FLOORS[2], 0.1]}>
        <primitive object={model.worker.mop} />
      </group>

      {/* Rasenpflege */}
      <group ref={mowerPerson}>
        <primitive object={model.worker.mower} />
      </group>

      {/* Winterdienst */}
      <group ref={shovelPerson}>
        <primitive object={model.worker.shovel} />
      </group>
      <SnowPath material={snowMaterial} phase={() => shovelPhase.current} amount={() => winter.current} />
      <Snowfall strength={winter} />

      {/* Melde-QR am Eingang (SecureOps) */}
      <group position={[-5.06, 1.62, BODY.z1]}>
        <primitive object={model.plaque} />
        <mesh ref={ring} position={[0, 0.06, 0.06]} material={Z.ring}>
          <ringGeometry args={[0.36, 0.385, 64]} />
        </mesh>
      </group>
      <group position={[-4.0, 0.06, 5.85]} rotation={[0, -2.45, 0]}>
        <primitive object={model.visitor} />
      </group>
    </group>
  );
}

const start = orbitPosition(VIEWS.ueberblick, new THREE.Vector3());

export const config: SceneConfig = {
  fov: 22,
  position: [start.x, start.y, start.z],
  target: VIEWS.ueberblick.target,
  extent: 21,
  light: [-16, 27, 19],
  liveShadows: true,
  groundY: -PLATE.thickness - 0.01,
};

