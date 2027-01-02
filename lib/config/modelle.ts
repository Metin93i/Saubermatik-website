/**
 * Verzeichnis aller 3D-Modelle. Sie zeigen, was zu einer Leistung gehört, alle am selben Gebäude.
 * Vorlage ist das eigene 3D-Modell des Hauses. Echte Materialien und Licht hat eine KI ergänzt, deshalb der Hinweis (`components/ui/Hinweis3D.tsx`).
 * Orange ist die Stelle, an der gearbeitet wird. Was Saubermatik wirklich gemacht hat, zeigen nur die echten Fotos in `photos.ts`.
 *
 * Alle Bilder sind 3 zu 2. `blick` ist der Ausschnitt auf schmalen Flächen, damit die Person im Bild bleibt.
 * `nah` ist die Nahaufnahme für kleine Felder: Mitte von links und oben in Prozent, dann die Vergrößerung.
 * Nach einer Änderung: `node scripts/bilder.mjs` und `node scripts/vorschaubilder.mjs`.
 */
type Modell = { src: string; alt: string; blick?: string; nah?: readonly [x: number, y: number, zoom: number] };

const VERZEICHNIS = {
  haus: {
    src: "/3d/haus.webp",
    alt: "3D-Modell eines Bürogebäudes mit gläsernem Treppenturm, Gehweg und Rasen. Eine Person in Orange reinigt das Glas vom Boden aus mit einer Bürste an der Stange.",
  },
  buero: {
    src: "/3d/buero.webp",
    alt: "3D-Modell ohne Dach: Blick von oben in ein Büro mit Schreibtischen und Holzboden. Eine Person wischt den Boden, daneben steht ein Reinigungswagen.",
    blick: "60% 50%",
  },
  etage: {
    src: "/3d/etage.webp",
    alt: "3D-Modell eines Bürogebäudes ohne Dach. Im obersten Stock liegen ein Büro, eine Teeküche und ein Wartebereich. Eine Person wischt den Boden.",
    blick: "50% 50%",
  },
  praxis: {
    src: "/3d/praxis.webp",
    alt: "3D-Modell ohne Dach: Blick von oben in eine Praxis mit Wartebereich, Empfang und zwei Behandlungsräumen. Eine Person wischt den Boden im Wartebereich.",
    blick: "20% 50%",
  },
  treppenhaus: {
    src: "/3d/treppenhaus.webp",
    alt: "3D-Modell: Hinter dem Glas ist die orange Treppe über mehrere Stockwerke zu sehen. Eine Person wischt den Platz vor dem Eingang.",
    blick: "42% 50%",
    nah: [44, 62, 1.5],
  },
  fenster: {
    src: "/3d/fenster.webp",
    alt: "3D-Modell: Eine Person reinigt den gläsernen Treppenturm vom Gehweg aus mit einer Bürste an der langen Stange. Die Rahmen des Turms sind orange.",
    blick: "34% 50%",
    nah: [44, 55, 1.1],
  },
  lamellen: {
    src: "/3d/lamellen.webp",
    alt: "3D-Modell eines Bürogebäudes mit orangen Raffstores. Eine Person reinigt vom Gehweg aus die Lamellen im ersten Stock mit einer Bürste an der Stange.",
    blick: "30% 50%",
    nah: [40, 52, 1.9],
  },
  raffstore: {
    src: "/3d/raffstore.webp",
    alt: "3D-Modell einer Hauswand mit Raffstore. Oben sind die Lamellen schon sauber, unten noch staubig. Eine Person reinigt sie mit einer weichen Bürste an der Stange.",
    blick: "52% 50%",
  },
  fassade: {
    src: "/3d/fassade.webp",
    alt: "3D-Modell eines Bürogebäudes mit oranger Fassade. Eine Person reinigt vom Gehweg aus die Wand zwischen den Fenstern mit einer Bürste an der Stange.",
    blick: "47% 50%",
    nah: [52, 58, 1.7],
  },
  grund: {
    src: "/3d/grund.webp",
    alt: "3D-Modell ohne Dach: leere Räume nach einem Umbau. Die Hälfte des Bodens ist noch staubig, die andere schon sauber. Dazwischen arbeitet eine Person, daneben steht die Maschine.",
    blick: "42% 50%",
    nah: [50, 40, 2],
  },
  hausmeister: {
    src: "/3d/hausmeister.webp",
    alt: "3D-Modell: Eine Person schiebt eine große Mülltonne mit orangem Deckel an die Straße. Drei weitere Tonnen stehen schon dort.",
    blick: "38% 50%",
    nah: [45, 62, 1.7],
  },
  gruen: {
    src: "/3d/gruen.webp",
    alt: "3D-Modell einer Außenanlage mit Rasen, Hecke und Bäumen. Eine Person mäht den Rasen neben dem Gebäude.",
    blick: "54% 50%",
    nah: [52, 62, 2],
  },
  raeumen: {
    src: "/3d/raeumen.webp",
    alt: "3D-Modell: Vor dem Gebäude steht ein Container mit einer Matratze, Brettern und Kartons. Eine Person bringt weitere Kartons mit der Sackkarre.",
    blick: "45% 50%",
    nah: [42, 58, 1.5],
  },
  winter: {
    src: "/3d/winter.webp",
    alt: "3D-Modell eines Bürogebäudes im Schnee. Eine Person räumt den Gehweg mit der Schneeschaufel.",
    blick: "52% 50%",
  },
} as const satisfies Record<string, Modell>;

export type ModellId = keyof typeof VERZEICHNIS;
export const MODELLE: Record<ModellId, (typeof VERZEICHNIS)[ModellId] & Modell> = VERZEICHNIS;

/** Ausschnitt, wenn das Bild eine Fläche füllt. */
export const modellBlick = (id: ModellId): string => MODELLE[id].blick ?? "50% 50%";

/** So nah rückt der Blick auf breiten Bildschirmen höchstens heran. Dort soll noch das Gebäude zu erkennen sein. */
const WEIT_ZOOM = 1.45;

/**
 * Ausschnitt für die Felder der Startseite als CSS-Variablen (siehe `angebot.css`).
 * Am Handy (`--nah-…`) ist das Feld fast quadratisch, sichtbar sind dann zwei Drittel der Breite.
 * Auf breiten Bildschirmen (`--weit-…`) hat das Feld das Format des Bildes.
 * Gerechnet wird, welcher Punkt beim Vergrößern stehen bleibt, damit `nah` in der Mitte landet.
 */
export function modellFeld(id: ModellId): Record<`--${string}`, string> {
  const { nah } = MODELLE[id];
  const blick = modellBlick(id);
  if (!nah) return { "--blick": blick };
  const [x, y, zoom] = nah;
  const breite = 2 / 3;
  const klemmen = (wert: number, max: number) => Math.min(Math.max(wert, 0), max);
  const links = klemmen(x / 100 - breite / 2, 1 - breite);
  const nahLinks = klemmen(x / 100 - breite / (2 * zoom), 1 - breite / zoom);
  const nahOben = klemmen(y / 100 - 1 / (2 * zoom), 1 - 1 / zoom);
  const rest = 1 - 1 / zoom;
  const prozent = (wert: number) => `${Math.round(wert * 1000) / 10}%`;
  const weit = Math.min(zoom, WEIT_ZOOM);
  /** Für das ganze Bild: 0 hält den linken oder oberen Rand fest, 1 den rechten oder unteren. */
  const punkt = (mitte: number) => prozent(klemmen((mitte / 100 - 1 / (2 * weit)) / (1 - 1 / weit), 1));
  return {
    "--blick": blick,
    "--nah-blick": `${prozent(links / (1 - breite))} 50%`,
    "--nah-zoom": String(zoom),
    "--weit-zoom": String(weit),
    "--weit-punkt": `${punkt(x)} ${punkt(y)}`,
    "--nah-punkt": `${prozent(klemmen((nahLinks - links) / (breite * rest), 1))} ${prozent(klemmen(nahOben / rest, 1))}`,
  };
}
