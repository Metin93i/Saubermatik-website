"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { use, useEffect, useMemo } from "react";
import { FitZoom, Stage } from "../kit/Stage";
import type { SceneProps } from "../scene-types";
import type { SceneModuleId } from "../scenes";
import { loadScene } from "./loaders";
import { Takt } from "./Takt";

export type SceneRuntimeProps = SceneProps & {
  module: SceneModuleId;
  /** Feste Station, wenn kein Scroll-Fortschritt von außen kommt. */
  fixedProgress?: number;
  /** Schmalstes Seitenverhältnis, bei dem das Motiv noch ganz im Bild ist. */
  safeAspect: number;
  /** Bis zu diesem Seitenverhältnis bleibt der linke Rand stehen. 0: immer mittig. */
  anchorAspect?: number;
  /** false: Bewegung anhalten (außerhalb des Sichtbereichs oder pausiert). */
  running: boolean;
  /** Standbild-Modus: Die Zeit steht. Für die Erzeugung der Standbilder. */
  frozen?: boolean;
  /** Zeitpunkt des Standbilds in Sekunden. Normal 0. Andere Werte dienen der Kontrolle der Bewegung. */
  frozenTime?: number;
  /** Kleinere Schatten und Auflösung für schwächere Geräte. */
  lowPower?: boolean;
  /** Das Modell läuft flüssig und darf das Standbild ablösen. */
  onReady?: () => void;
  /** Das Gerät ist zu langsam für das Modell. */
  onSlow?: () => void;
  /** Der Browser hat der Canvas die Grafikkarte entzogen. Dann zeigt der Rahmen wieder das Standbild. */
  onLost?: () => void;
};

function LookAt({ target }: { target: [number, number, number] }) {
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    camera.lookAt(target[0], target[1], target[2]);
  }, [camera, target]);
  return null;
}

/** Rechnet im Standbild-Modus einige Bilder zum festen Zeitpunkt und meldet dann fertig. */
function FrozenDriver({ time, onDone }: { time: number; onDone?: () => void }) {
  const advance = useThree((s) => s.advance);
  useEffect(() => {
    let n = 0;
    let raf = 0;
    const tick = () => {
      advance(time);
      n += 1;
      if (n < 8) raf = requestAnimationFrame(tick);
      else onDone?.();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [advance, onDone, time]);
  return null;
}

export default function SceneRuntime({
  module,
  fixedProgress = 0,
  safeAspect,
  anchorAspect = 0,
  running,
  frozen = false,
  frozenTime = 0,
  lowPower = false,
  onReady,
  onSlow,
  onLost,
  progress,
  pointer,
  shot,
}: SceneRuntimeProps) {
  const mod = use(loadScene(module));
  const fixed = useMemo(() => ({ current: fixedProgress }), [fixedProgress]);
  const Scene = mod.default;
  const cfg = mod.config;
  return (
    <Canvas
      shadows="variance"
      frameloop="never"
      dpr={lowPower ? [1, 1.5] : [1, 1.75]}
      camera={{ position: cfg.position, fov: cfg.fov, near: 1, far: 300 }}
      gl={{ antialias: true, alpha: true }}
      resize={{ scroll: false, debounce: { scroll: 0, resize: 120 } }}
      onCreated={({ gl }) => {
        // Auch beim normalen Abbau meldet der Browser einen Verlust. Dann ist die Zeichenfläche aber schon weg.
        gl.domElement.addEventListener("webglcontextlost", () => {
          if (gl.domElement.isConnected) onLost?.();
        });
      }}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      aria-hidden
      tabIndex={-1}
    >
      <Stage
        extent={cfg.extent}
        lightPosition={cfg.light}
        liveShadows={!frozen && Boolean(cfg.liveShadows)}
        shadowMapSize={lowPower ? 1024 : 2048}
        groundY={cfg.groundY}
      />
      <FitZoom safeAspect={safeAspect} anchorAspect={anchorAspect} />
      <LookAt target={cfg.target} />
      <Scene progress={progress ?? fixed} pointer={pointer} shot={shot} />
      {/* Zuletzt, damit beim ersten Bild alles steht. */}
      {frozen ? <FrozenDriver time={frozenTime} onDone={onReady} /> : <Takt running={running} onReady={onReady} onSlow={onSlow} />}
    </Canvas>
  );
}
