/**
 * Verzeichnis aller 3D-Ansichten: Standbild, Format, Beschreibung.
 * Diese Datei ist leicht und darf auch auf dem Server gelesen werden.
 *
 * Eine Ansicht ist ein Modell (module) an einer festen Station (progress).
 * `safe` ist das schmalste Seitenverhältnis, bei dem das Motiv noch ganz im Bild ist.
 * `anchor`: Auf schmaleren Flächen als dieses Verhältnis bleibt der linke Rand stehen, rechts fällt etwas weg.
 * `fit`: „frei“ zeigt das Modell immer ganz, „voll“ füllt auch sehr breite Flächen.
 */

/** Stationen der Kamerafahrt am Objektmodell. Reihenfolge = Scroll-Reihenfolge. */
export const OBJEKT_BEATS = ["ueberblick", "glas", "innen", "gruen", "winter", "melden"] as const;
export type ObjektBeat = (typeof OBJEKT_BEATS)[number];

/** Große Bühne mit Kamerafahrt. */
const STAGE = { width: 2240, height: 1400, safe: 1, anchor: 1.2, fit: "voll" } as const;
/** Einzelmodell auf eigener Platte, frei auf der Seite. */
const PIECE = { width: 1600, height: 1200, safe: 1.05, anchor: 0, fit: "frei" } as const;

export const SCENES = {
  objekt: {
    module: "objekt",
    progress: 0,
    poster: "/3d/objekt.webp",
    ...STAGE,
    fit: "frei",
    alt: "Modell eines Bürogebäudes mit gläsernem Treppenturm. Eine Person in oranger Jacke reinigt das Glas mit einer Teleskopstange.",
  },
  "objekt-glas": {
    module: "objekt",
    progress: 1,
    poster: "/3d/objekt-glas.webp",
    ...STAGE,
    alt: "Modell: Glasturm und Raffstore des Gebäudes sind orange markiert. Eine Person reinigt das Glas mit der Teleskopstange.",
  },
  "objekt-innen": {
    module: "objekt",
    progress: 2,
    poster: "/3d/objekt-innen.webp",
    ...STAGE,
    alt: "Modell: Das Dach ist abgehoben. Im Büro wischt eine Person den Boden, daneben steht ein Reinigungswagen.",
  },
  "objekt-gruen": {
    module: "objekt",
    progress: 3,
    poster: "/3d/objekt-gruen.webp",
    ...STAGE,
    alt: "Modell: Außenanlage mit Rasen, Hecke und Bäumen. Eine Person mäht den Rasen.",
  },
  "objekt-winter": {
    module: "objekt",
    progress: 4,
    poster: "/3d/objekt-winter.webp",
    ...STAGE,
    alt: "Modell: Es liegt Schnee. Eine Person räumt den Gehweg vor dem Gebäude.",
  },
  "objekt-melden": {
    module: "objekt",
    progress: 5,
    poster: "/3d/objekt-melden.webp",
    ...STAGE,
    alt: "Modell: Am Eingang hängt ein blaues Schild mit QR-Code. Eine Person scannt den Code mit dem Handy.",
  },
  raffstore: {
    module: "raffstore",
    progress: 0,
    poster: "/3d/raffstore.webp",
    ...PIECE,
    alt: "Modell: Fenster mit Raffstore. Eine Person reinigt die Lamellen einzeln mit einer weichen Bürste an der Stange.",
  },
} as const;

export type SceneId = keyof typeof SCENES;
/** Standbilder der Stationen in der Reihenfolge der Kamerafahrt. */
export const OBJEKT_STATIONS = ["objekt", "objekt-glas", "objekt-innen", "objekt-gruen", "objekt-winter", "objekt-melden"] as const satisfies readonly SceneId[];
export type SceneModuleId = (typeof SCENES)[SceneId]["module"];
export const SCENE_IDS = Object.keys(SCENES) as SceneId[];
