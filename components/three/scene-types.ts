import type { ComponentType, RefObject } from "react";
import type { ObjektShot } from "./scenes";

export type V3 = [number, number, number];

/** Was jede 3D-Szene von außen bekommt. */
export type SceneProps = {
  /** Fortschritt in Stationen (0, 1, 2 ...). Nur für Szenen mit Kamerafahrt. */
  progress?: RefObject<number>;
  /** Zeigerposition -1..1 für leichte Parallaxe. */
  pointer?: RefObject<{ x: number; y: number }>;
  /** Nahansicht für ein Standbild. */
  shot?: ObjektShot;
};

/** Rahmendaten einer Szene: Kamera und Licht. */
export type SceneConfig = {
  fov: number;
  position: V3;
  target: V3;
  /** Halbe Kantenlänge des Schattenbereichs. */
  extent: number;
  light?: V3;
  /** true, wenn sich Schatten werfende Teile deutlich bewegen. */
  liveShadows?: boolean;
  /** Höhe der Fläche, auf der das Modell steht. Dort fällt sein Schatten hin. */
  groundY?: number;
};

export type SceneModule = {
  default: ComponentType<SceneProps>;
  config: SceneConfig;
};
