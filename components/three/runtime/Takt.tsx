import { useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";

/** Dauert ein Bild im Mittel länger, ist das Standbild die bessere Wahl. Das entspricht 24 Bildern je Sekunde. */
const ZU_LANGSAM_MS = 42;
/** So langsam ist nur ein Gerät ohne Grafikkarte. Dann nach wenigen Bildern aufhören. */
const VIEL_ZU_LANGSAM_MS = 150;
/** Die ersten Bilder dauern auf jedem Gerät länger. Sie zählen nicht. */
const AUFWAERMEN = 2;
/** So viele Bilder entscheiden. Danach zählen immer die letzten. */
const PROBEN = 12;
/** Kürzere Abstände gibt es nur an Bildschirmen mit mehr als 100 Hertz. Dort reicht jedes zweite Bild. */
const KLEINSTER_ABSTAND_MS = 10;

const mitte = (werte: readonly number[]) => [...werte].sort((a, b) => a - b)[Math.floor(werte.length / 2)];

type Props = {
  running: boolean;
  /** Das Modell läuft flüssig und darf das Standbild ablösen. */
  onReady?: () => void;
  /** Das Gerät ist zu langsam. */
  onSlow?: () => void;
};

/**
 * Zeichnet Bild für Bild und achtet darauf, dass das Modell die Seite nie ausbremst.
 * Nach einer Pause läuft die Bewegung dort weiter, wo sie stand.
 */
export function Takt({ running, onReady, onSlow }: Props) {
  const advance = useThree((s) => s.advance);
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const [vorbereitet, setVorbereitet] = useState(false);
  const zeit = useRef(0);
  const bilder = useRef(0);
  const proben = useRef<number[]>([]);
  const gemeldet = useRef(false);

  // Die Grafikkarte bereitet ihre Programme nebenher vor. Ohne diesen Schritt stünde die Seite beim ersten Bild still.
  useEffect(() => {
    let da = true;
    void gl.compileAsync(scene, camera).then(() => {
      if (da) setVorbereitet(true);
    });
    return () => {
      da = false;
    };
  }, [camera, gl, scene]);

  useEffect(() => {
    if (!running || !vorbereitet) return;
    const ctx = gl.getContext() as WebGL2RenderingContext;
    let raf = 0;
    let vorher = 0;
    let fertig: WebGLSync | null = null;

    /** Misst, wie lange das vorige Bild gebraucht hat, vom Zeichnen bis zur Anzeige. */
    const messe = (ms: number) => {
      bilder.current += 1;
      if (bilder.current <= AUFWAERMEN) return;
      proben.current = [...proben.current, ms].slice(-PROBEN);
      const anzahl = proben.current.length;
      const dauer = mitte(proben.current);
      if ((anzahl >= 3 && dauer > VIEL_ZU_LANGSAM_MS) || (anzahl === PROBEN && dauer > ZU_LANGSAM_MS)) return onSlow?.();
      if (anzahl < PROBEN || gemeldet.current) return;
      gemeldet.current = true;
      onReady?.();
    };

    const zeichne = (jetzt: number) => {
      raf = requestAnimationFrame(zeichne);
      const abstand = vorher ? jetzt - vorher : 0;
      if (vorher && abstand < KLEINSTER_ABSTAND_MS) return;
      // Erst wenn die Grafikkarte mit dem vorigen Bild fertig ist, kommt das nächste. Sonst stauen sich Bilder und Klicks bleiben hängen.
      if (fertig && ctx.getSyncParameter(fertig, ctx.SYNC_STATUS) === ctx.UNSIGNALED) return;
      ctx.deleteSync(fertig);
      if (vorher) messe(abstand);
      vorher = jetzt;
      zeit.current += Math.min(abstand, 100) / 1000;
      advance(zeit.current);
      fertig = ctx.fenceSync(ctx.SYNC_GPU_COMMANDS_COMPLETE, 0);
      ctx.flush();
    };
    raf = requestAnimationFrame(zeichne);
    return () => {
      cancelAnimationFrame(raf);
      ctx.deleteSync(fertig);
    };
  }, [advance, gl, onReady, onSlow, running, vorbereitet]);

  // Eine neue Größe löscht das Bild. Steht das Modell gerade, wird es einmal neu gezeichnet.
  useEffect(() => {
    if (!running && gemeldet.current) advance(zeit.current);
  }, [advance, running, size]);

  return null;
}
