"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { releaseSlot, requestSlot } from "./runtime/budget";
import { SCENES, type SceneId } from "./scenes";
import "./scene-frame.css";

const SceneRuntime = dynamic(() => import("./runtime/SceneRuntime"), { ssr: false });

type Props = {
  scene: SceneId;
  className?: string;
  /**
   * "auto": Standbild zuerst, bewegtes Modell wenn es sichtbar ist und das Gerät es schafft.
   * "still": immer nur das Standbild. Für Listen und kleine Flächen.
   */
  mode?: "auto" | "still";
  /** Wichtigstes Modell der Seite: Standbild mit Vorrang laden, immer einen Platz zum Laufen bekommen. */
  priority?: boolean;
  /** Breite des Standbilds für den Browser. Faustregel: Höhe der Fläche mal 1,2. */
  sizes?: string;
  /** Fortschritt der Kamerafahrt in Stationen. Kommt von der Seite (Scrollen). */
  progress?: RefObject<number>;
  /** Leichte Drehung mit dem Zeiger. */
  parallax?: boolean;
  /** Text für Screenreader. Leer lassen, wenn das Modell nur schmückt. */
  alt?: string;
  /** Meldet, ob das bewegte Modell gerade läuft. */
  onLiveChange?: (live: boolean) => void;
};

const PAUSE_KEY = "sm-3d-pause";
const subscribeNever = () => () => {};

/** Darf dieses Gerät bewegtes 3D zeigen? Sonst bleibt das Standbild. */
function canAnimate(): boolean {
  if (!("WebGL2RenderingContext" in window)) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && /2g$/.test(nav.connection.effectiveType)) return false;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return false;
  if ((nav.hardwareConcurrency ?? 8) <= 2) return false;
  return true;
}

function isLowPower(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return window.matchMedia("(pointer: coarse)").matches || (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4);
}

/** Standbild-Modus: Die Adresse endet auf ?poster. Damit entstehen die Standbilder. */
function isPosterMode(): boolean {
  return new URLSearchParams(window.location.search).has("poster");
}

/** Zeitpunkt des Standbilds: ?poster&t=7.5 zeigt die Bewegung nach 7,5 Sekunden. */
function posterTime(): number {
  const t = Number(new URLSearchParams(window.location.search).get("t"));
  return Number.isFinite(t) ? t : 0;
}

/** Liest einen Wert, den es nur im Browser gibt. Auf dem Server gilt `false`. */
function useBrowserFlag(read: () => boolean): boolean {
  return useSyncExternalStore(subscribeNever, read, () => false);
}

// Pause gilt für alle 3D-Modelle der Seite gemeinsam.
const pauseListeners = new Set<() => void>();
function subscribePause(cb: () => void) {
  pauseListeners.add(cb);
  return () => {
    pauseListeners.delete(cb);
  };
}
function readPause(): boolean {
  try {
    return window.sessionStorage.getItem(PAUSE_KEY) === "1";
  } catch {
    return false;
  }
}
function writePause(next: boolean) {
  try {
    window.sessionStorage.setItem(PAUSE_KEY, next ? "1" : "0");
  } catch {
    /* Speicher gesperrt: Die Pause gilt dann nur für dieses Modell bis zum Neuladen nicht. */
  }
  pauseListeners.forEach((cb) => cb());
}

class Boundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Zeigt ein 3D-Modell. Zuerst steht ein Standbild im HTML.
 * Das bewegte Modell wird erst geladen, wenn es sichtbar ist und das Gerät es schafft.
 * Es laufen nie mehr als zwei Modelle gleichzeitig (auf Handys eines).
 */
export function SceneFrame({
  scene,
  className = "",
  mode = "auto",
  priority = false,
  sizes = "100vw",
  progress,
  parallax = false,
  alt,
  onLiveChange,
}: Props) {
  const meta = SCENES[scene];
  const slot = useId();
  const box = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const frozen = useBrowserFlag(isPosterMode);
  const capable = useBrowserFlag(canAnimate);
  const lowPower = useBrowserFlag(isLowPower);
  const paused = useSyncExternalStore(subscribePause, readPause, () => false);
  const [granted, setGranted] = useState(false);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || !capable || frozen || mode === "still") return;
    const limit = lowPower ? 1 : 2;
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
    const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
    let asked = false;
    let idle = 0;
    let wait = 0;
    let leave = 0;
    const ask = () => requestSlot(slot, limit, () => setGranted(true), priority);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        setInView(visible);
        if (visible) {
          window.clearTimeout(leave);
          leave = 0;
          if (!asked) {
            asked = true;
            if (ric) idle = ric(ask, { timeout: 1200 });
            else wait = window.setTimeout(ask, 200);
          }
        } else if (asked && !leave) {
          // Kurz warten, damit schnelles Hin- und Herscrollen das Modell nicht ständig neu startet.
          leave = window.setTimeout(() => {
            leave = 0;
            asked = false;
            releaseSlot(slot, limit);
            setGranted(false);
            setReady(false);
          }, 1500);
        }
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(leave);
      window.clearTimeout(wait);
      if (idle && cic) cic(idle);
      releaseSlot(slot, limit);
    };
  }, [capable, frozen, lowPower, mode, priority, slot]);

  const isLive = ready && granted && !failed && !frozen;

  useEffect(() => {
    if (!parallax || !isLive) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [parallax, isLive]);

  useEffect(() => {
    onLiveChange?.(isLive);
  }, [isLive, onLiveChange]);

  const onReady = useCallback(() => {
    setReady(true);
    if (isPosterMode()) (window as unknown as { __sceneReady?: boolean }).__sceneReady = true;
  }, []);
  const onError = useCallback(() => setFailed(true), []);

  const showCanvas = (frozen || granted) && !failed;
  return (
    <div
      ref={box}
      className={`scene-frame ${className}`}
      data-live={isLive || (frozen && ready) ? "true" : "false"}
      data-frozen={frozen ? "true" : undefined}
      style={{ "--scene-aspect": meta.width / meta.height, "--scene-safe": meta.safe } as CSSProperties}
    >
      <Image
        className="scene-frame__poster"
        src={meta.poster}
        width={meta.width}
        height={meta.height}
        alt={alt ?? ""}
        sizes={sizes}
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        draggable={false}
      />
      {showCanvas ? (
        <Boundary onError={onError}>
          <Suspense fallback={null}>
            <div className="scene-frame__canvas">
              <SceneRuntime
                module={meta.module}
                fixedProgress={meta.progress}
                safeAspect={meta.safe}
                running={inView && !paused}
                frozen={frozen}
                frozenTime={frozen ? posterTime() : 0}
                lowPower={lowPower}
                onReady={onReady}
                onLost={onError}
                progress={progress}
                pointer={parallax ? pointer : undefined}
              />
            </div>
          </Suspense>
        </Boundary>
      ) : null}
      {isLive ? (
        <button type="button" className="scene-frame__pause" onClick={() => writePause(!paused)} aria-pressed={paused}>
          <span aria-hidden className="scene-frame__pause-icon" data-paused={paused ? "true" : "false"} />
          <span className="scene-frame__sr">{paused ? "3D-Animation fortsetzen" : "3D-Animation anhalten"}</span>
        </button>
      ) : null}
    </div>
  );
}
