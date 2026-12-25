"use client";

import dynamic from "next/dynamic";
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
import { Bild } from "@/components/ui/Bild";
import { releaseSlot, requestSlot } from "./runtime/budget";
import { SCENES, sceneShot, type SceneId } from "./scenes";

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
  /** Alle Stationen der Kamerafahrt. Solange kein bewegtes Modell läuft, wechseln stattdessen ihre Standbilder. */
  stations?: readonly SceneId[];
  /** Nummer der gerade gezeigten Station. Nur zusammen mit `stations`. */
  station?: number;
  /** Leichte Drehung mit dem Zeiger. */
  parallax?: boolean;
  /** Text für Screenreader. Leer lassen, wenn das Modell nur schmückt. */
  alt?: string;
  /** Meldet, ob das bewegte Modell gerade läuft. */
  onLiveChange?: (live: boolean) => void;
};

const PAUSE_KEY = "sm-3d-pause";
const subscribeNever = () => () => {};
const always = () => true;

/** Einmal zu langsam heißt: Bis zum Neuladen bleiben alle Modelle Standbilder. */
let zuLangsam = false;

/** Rechnet hier eine Grafikkarte? Ohne sie, zum Beispiel bei Fernzugriff, würde das Modell die ganze Seite ausbremsen. */
function hatGrafikkarte(): boolean {
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return Boolean(gl);
}

const WENIGER_BEWEGUNG = "(prefers-reduced-motion: reduce)";

/** Darf dieses Gerät bewegtes 3D zeigen? Sonst bleibt das Standbild. */
function canAnimate(): boolean {
  if (zuLangsam) return false;
  if (!("WebGL2RenderingContext" in window)) return false;
  if (window.matchMedia(WENIGER_BEWEGUNG).matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number };
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return false;
  if ((nav.hardwareConcurrency ?? 8) <= 2) return false;
  return true;
}

/** Hört mit, wenn jemand „weniger Bewegung“ bei offener Seite umstellt. */
function subscribeMotion(cb: () => void) {
  const frage = window.matchMedia(WENIGER_BEWEGUNG);
  frage.addEventListener("change", cb);
  return () => frage.removeEventListener("change", cb);
}

/** Datensparen oder sehr langsames Netz. Nur vor dem Start wichtig: Ein laufendes Modell lädt nichts mehr nach. */
function istNetzKnapp(): boolean {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };
  return Boolean(connection?.saveData) || /2g$/.test(connection?.effectiveType ?? "");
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
function useBrowserFlag(read: () => boolean, subscribe: (cb: () => void) => () => void = subscribeNever): boolean {
  return useSyncExternalStore(subscribe, read, () => false);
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
  stations,
  station = 0,
  parallax = false,
  alt,
  onLiveChange,
}: Props) {
  const meta = SCENES[scene];
  const slot = useId();
  const box = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const frozen = useBrowserFlag(isPosterMode);
  const capable = useBrowserFlag(canAnimate, subscribeMotion);
  const inBrowser = useBrowserFlag(always);
  const lowPower = useBrowserFlag(isLowPower);
  const paused = useSyncExternalStore(subscribePause, readPause, () => false);
  const [granted, setGranted] = useState(false);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  // Standbilder der anderen Stationen erst laden, wenn sie bald gebraucht werden.
  const [wanted, setWanted] = useState<readonly number[]>([0]);
  const [loaded, setLoaded] = useState<readonly number[]>([0]);
  const [held, setHeld] = useState(0);
  const [waited, setWaited] = useState(false);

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
    let slow = 0;
    // Das Modell startet erst, wenn jemand die Maus bewegt, scrollt oder tippt. Bis dahin steht das gleiche Bild da. Das spart Daten und Akku.
    let touched = navigator.userActivation?.hasBeenActive ?? false;
    let pending = false;
    const ask = () => {
      if (!touched) {
        pending = true;
        return;
      }
      if (istNetzKnapp()) {
        setFailed(true);
        return;
      }
      // Erst hier prüfen, nicht schon beim Laden der Seite. Die Prüfung kostet einen Moment.
      if (!hatGrafikkarte()) {
        zuLangsam = true;
        setFailed(true);
        return;
      }
      requestSlot(slot, limit, () => setGranted(true), priority);
      slow = window.setTimeout(() => setWaited(true), 3500);
    };
    const signals = ["scroll", "pointermove", "pointerdown", "keydown"] as const;
    const onSignal = () => {
      signals.forEach((name) => window.removeEventListener(name, onSignal));
      touched = true;
      if (pending) ask();
    };
    if (!touched) signals.forEach((name) => window.addEventListener(name, onSignal, { passive: true, once: true }));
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
          // Kurz warten, damit schnelles Hin- und Herscrollen das Modell nicht ständig neu startet. Handys brauchen den Speicher eher zurück.
          leave = window.setTimeout(
            () => {
              leave = 0;
              asked = false;
              releaseSlot(slot, limit);
              setGranted(false);
              setReady(false);
            },
            lowPower ? 1500 : 10_000,
          );
        }
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      signals.forEach((name) => window.removeEventListener(name, onSignal));
      window.clearTimeout(leave);
      window.clearTimeout(wait);
      window.clearTimeout(slow);
      if (idle && cic) cic(idle);
      releaseSlot(slot, limit);
      // Ohne diese beiden Zeilen liefe das Modell weiter, wenn jemand „weniger Bewegung“ einschaltet.
      setGranted(false);
      setReady(false);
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
  const onSlow = useCallback(() => {
    zuLangsam = true;
    setFailed(true);
  }, []);

  // Solange kein bewegtes Modell läuft, zeigt die Bühne das Standbild der aktuellen Station.
  // Kommt keines mehr, lädt das nächste Bild schon mit. Das entscheidet erst der Browser.
  // Bis ein Bild da ist, bleibt das vorige stehen.
  const nurStandbild = !capable || failed || waited;
  const useStills = inBrowser && Boolean(stations) && !isLive && (nurStandbild || station > 0 || held > 0);
  if (useStills) {
    const next = nurStandbild ? [station, station + 1] : [station];
    const missing = next.filter((i) => i < (stations?.length ?? 0) && !wanted.includes(i));
    if (missing.length) setWanted([...wanted, ...missing]);
    if (held !== station && loaded.includes(station)) setHeld(station);
  }
  const current = useStills ? held : 0;

  const showCanvas = (frozen || granted) && !failed;
  return (
    <div
      ref={box}
      className={`scene-frame ${className}`}
      data-live={isLive || (frozen && ready) ? "true" : "false"}
      data-frozen={frozen ? "true" : undefined}
      style={{ "--scene-safe": meta.safe, "--scene-anchor": meta.anchor } as CSSProperties}
    >
      {(stations ?? [scene]).map((id, i) =>
        wanted.includes(i) ? (
          <Bild
            key={id}
            className="scene-frame__poster"
            data-on={i === current ? "true" : "false"}
            data-fit={SCENES[id].fit}
            style={{ "--scene-aspect": SCENES[id].width / SCENES[id].height } as CSSProperties}
            src={SCENES[id].poster}
            alt={stations ? SCENES[id].alt : (alt ?? "")}
            aria-hidden={i === current ? undefined : true}
            sizes={sizes}
            vorrang={priority && i === 0}
            loading={priority || i > 0 ? "eager" : "lazy"}
            onLoad={
              i > 0
                ? (e) => {
                    // Erst fertig entpacken, dann zeigen. Sonst ist das Fenster beim Wechsel kurz leer.
                    const fertig = () => setLoaded((list) => (list.includes(i) ? list : [...list, i]));
                    e.currentTarget.decode().then(fertig, fertig);
                  }
                : undefined
            }
            draggable={false}
          />
        ) : null,
      )}
      {showCanvas ? (
        <Boundary onError={onError}>
          <Suspense fallback={null}>
            <div className="scene-frame__canvas">
              <SceneRuntime
                module={meta.module}
                fixedProgress={meta.progress}
                safeAspect={meta.safe}
                anchorAspect={meta.anchor}
                // Auch ein angehaltenes Modell zeichnet zuerst ein Bild. Danach erscheint der Knopf zum Fortsetzen.
                running={inView && !(paused && ready)}
                frozen={frozen}
                frozenTime={frozen ? posterTime() : 0}
                lowPower={lowPower}
                onReady={onReady}
                onSlow={onSlow}
                onLost={onError}
                progress={progress}
                pointer={parallax ? pointer : undefined}
                shot={sceneShot(scene)}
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
