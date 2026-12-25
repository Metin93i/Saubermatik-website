import { useFrame } from "@react-three/fiber";
import type { RefObject } from "react";
import type * as THREE from "three";
import type { SceneConfig, V3 } from "../scene-types";

/**
 * Einheitlicher Blick auf kleine Modelle: von vorne rechts oben.
 * Alle Einzelmodelle nutzen denselben Winkel. So wirken sie wie eine Familie.
 */
export function fragmentView(distance: number, target: V3 = [0, 1.5, 0], yaw = 0.66, pitch = 0.4): Pick<SceneConfig, "fov" | "position" | "target"> {
  const c = Math.cos(pitch);
  return {
    fov: 22,
    target,
    position: [target[0] + Math.sin(yaw) * c * distance, target[1] + Math.sin(pitch) * distance, target[2] + Math.cos(yaw) * c * distance],
  };
}

/** Ruhiges Hin- und Herdrehen eines Modells. Der Zeiger dreht es leicht mit. */
export function useTurntable(
  ref: RefObject<THREE.Object3D | null>,
  pointer?: RefObject<{ x: number; y: number }>,
  { base = 0, swing = 0.07, speed = 0.22 }: { base?: number; swing?: number; speed?: number } = {},
) {
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = base + Math.sin(clock.elapsedTime * speed) * swing + (pointer?.current?.x ?? 0) * 0.14;
  });
}

/** Zeit in einer Schleife: 0..1. `offset` verschiebt den Startpunkt, damit das Standbild (Zeit 0) gut aussieht. */
export function loop(time: number, duration: number, offset = 0) {
  return (((time / duration + offset) % 1) + 1) % 1;
}

/** Fester Zufallswert 0..1 je Nummer. Immer gleich, damit Standbild und Bewegung zusammenpassen. */
export function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}
