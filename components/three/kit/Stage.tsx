"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { V3 } from "../scene-types";
import { buildEnvironment } from "./env";
import { gibFormenFrei } from "./geo";
import { gibMaterialienFrei } from "./materials";

// Weiche Schatten (VSM) lassen an Kanten etwas Licht durchscheinen. Eine höhere Schwelle verhindert helle Säume.
const chunk = THREE.ShaderChunk as { shadowmap_pars_fragment: string };
chunk.shadowmap_pars_fragment = chunk.shadowmap_pars_fragment.replace(
  "( softness_probability - 0.3 ) / ( 0.95 - 0.3 )",
  "( softness_probability - 0.55 ) / ( 0.97 - 0.55 )",
);

/** Geteilte Formen und Materialien vom Renderer lösen. Sonst hält three.js ihn nach dem Verlassen der Seite im Speicher. */
function gibGeteiltesFrei() {
  gibFormenFrei();
  gibMaterialienFrei();
}

type StageProps = {
  /** Halbe Kantenlänge des Schattenbereichs um den Ursprung. */
  extent?: number;
  lightPosition?: V3;
  /** true: Schatten laufen mit bewegten Teilen mit. false: Schatten einmal rechnen. */
  liveShadows?: boolean;
  shadowMapSize?: number;
  /** Höhe der unsichtbaren Fläche, die den Schatten des Modells auffängt. */
  groundY?: number;
};

/** Tageslicht, weiche Schatten und Farbwiedergabe für alle Modelle. */
export function Stage({ extent = 18, lightPosition = [-13, 24, 15], liveShadows = false, shadowMapSize = 2048, groundY }: StageProps) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const frames = useRef(0);

  useEffect(() => {
    gl.toneMapping = THREE.NeutralToneMapping;
    gl.toneMappingExposure = 1;
    const texture = buildEnvironment(gl);
    scene.environment = texture;
    scene.environmentIntensity = 0.55;
    return () => {
      scene.environment = null;
      texture.dispose();
    };
  }, [gl, scene]);

  useEffect(() => {
    gl.shadowMap.autoUpdate = liveShadows;
    gl.shadowMap.needsUpdate = true;
    frames.current = 0;
  }, [gl, liveShadows]);

  useFrame(() => {
    // Stehende Schatten: in den ersten Bildern nachziehen, bis alles aufgebaut ist.
    if (!liveShadows && frames.current < 4) gl.shadowMap.needsUpdate = true;
    frames.current += 1;
  });

  useEffect(() => gibGeteiltesFrei, []);

  // Enger Tiefenbereich für die Schattenkarte. Sonst reicht ihre Genauigkeit nicht und Flächen beschatten sich selbst.
  const distance = Math.hypot(...lightPosition);
  const depth = extent * 1.2;

  return (
    <>
      <hemisphereLight args={["#ffffff", "#c6d1d9", 0.9]} />
      <directionalLight
        position={lightPosition}
        intensity={3}
        color="#fffaf2"
        castShadow
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-camera-left={-extent}
        shadow-camera-right={extent}
        shadow-camera-top={extent}
        shadow-camera-bottom={-extent}
        shadow-camera-near={Math.max(0.5, distance - depth)}
        shadow-camera-far={distance + depth}
        shadow-radius={7}
        shadow-blurSamples={16}
        shadow-bias={-0.0011}
        shadow-normalBias={0.05}
      />
      {groundY === undefined ? null : (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, groundY, 0]} receiveShadow>
          <planeGeometry args={[extent * 6, extent * 6]} />
          <shadowMaterial transparent opacity={0.13} depthWrite={false} />
        </mesh>
      )}
    </>
  );
}

/**
 * Die Bildhöhe bleibt fest. Breite Flächen zeigen links und rechts mehr.
 * Erst wenn die Fläche schmaler ist als `safeAspect`, zoomt die Kamera heraus.
 *
 * `anchorAspect` hält den linken Rand fest: Ist die Fläche schmaler als dieses Verhältnis,
 * fällt nur rechts etwas weg. Gleiche Rechnung wie in scene-frame.css, damit beim Wechsel
 * vom Standbild zum bewegten Modell nichts springt.
 */
export function FitZoom({ safeAspect, anchorAspect = 0 }: { safeAspect: number; anchorAspect?: number }) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  useEffect(() => {
    const width = size.width;
    const height = Math.max(1, size.height);
    const cam = camera as THREE.PerspectiveCamera;
    cam.zoom = Math.min(1, width / height / safeAspect);
    const shift = Math.max(0, (Math.min(height, width / safeAspect) * anchorAspect - width) / 2);
    if (shift > 0) cam.setViewOffset(width, height, -shift, 0, width, height);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
  }, [anchorAspect, camera, safeAspect, size]);
  return null;
}
