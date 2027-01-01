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

/** Nahansichten am selben Modell für die Leistungsseiten. Es gibt sie nur als Standbild. */
export const OBJEKT_SHOTS = ["fenster", "lamellen", "fassade", "treppenhaus", "unterhalt", "praxis", "grund", "hausmeister", "raeumen"] as const;
export type ObjektShot = (typeof OBJEKT_SHOTS)[number];

/** Große Bühne mit Kamerafahrt. */
const STAGE = { width: 2240, height: 1400, safe: 0.85, anchor: 1.2, fit: "voll" } as const;
/** Einzelmodell auf eigener Platte, frei auf der Seite. Das Bild ist breiter als das Modell, damit auch der Schatten ganz darauf passt. */
const PIECE = { width: 2160, height: 1200, safe: 1.05, anchor: 0, fit: "frei" } as const;

export const SCENES = {
  objekt: {
    module: "objekt",
    progress: 0,
    poster: "/3d/objekt.webp",
    ...STAGE,
    width: 2480,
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
  "objekt-fenster": {
    module: "objekt-still",
    progress: 1,
    shot: "fenster",
    poster: "/3d/objekt-fenster.webp",
    ...STAGE,
    alt: "Modell: Eine Person reinigt den gläsernen Treppenturm mit der Teleskopstange vom Gehweg aus. Die Glasfläche ist orange markiert.",
  },
  "objekt-lamellen": {
    module: "objekt-still",
    progress: 1,
    shot: "lamellen",
    poster: "/3d/objekt-lamellen.webp",
    ...STAGE,
    alt: "Modell: Eine Person reinigt vom Gehweg aus einen Raffstore im ersten Stock mit einer Bürste an der Stange. Alle Raffstores des Gebäudes sind orange markiert.",
  },
  "objekt-fassade": {
    module: "objekt-still",
    progress: 1,
    shot: "fassade",
    poster: "/3d/objekt-fassade.webp",
    ...STAGE,
    alt: "Modell: Eine Person reinigt vom Gehweg aus die Wand zwischen den Fenstern mit einer Bürste an der Stange. Die Fassade ist orange markiert.",
  },
  "objekt-treppenhaus": {
    module: "objekt-still",
    progress: 2,
    shot: "treppenhaus",
    poster: "/3d/objekt-treppenhaus.webp",
    ...STAGE,
    alt: "Modell: Blick durch das Glas in das Treppenhaus. Die Treppe ist orange markiert, am Eingang wischt eine Person den Boden.",
  },
  "objekt-unterhalt": {
    module: "objekt-still",
    progress: 2,
    shot: "unterhalt",
    poster: "/3d/objekt-unterhalt.webp",
    ...STAGE,
    alt: "Modell: Blick von oben in ein Büro mit Schreibtischen. Eine Person wischt den Boden, daneben steht ein Reinigungswagen.",
  },
  "objekt-praxis": {
    module: "objekt-still",
    progress: 2,
    shot: "praxis",
    poster: "/3d/objekt-praxis.webp",
    ...STAGE,
    alt: "Modell: Blick von oben in eine Praxis mit Wartebereich, Empfang und zwei Behandlungsräumen. Eine Person wischt den Boden im Wartebereich.",
  },
  "objekt-grund": {
    module: "objekt-still",
    progress: 2,
    shot: "grund",
    poster: "/3d/objekt-grund.webp",
    ...STAGE,
    alt: "Modell: Blick von oben in leere Räume nach einem Umbau. Ein Teil des Bodens ist noch staubig, eine Person reinigt ihn Bahn für Bahn.",
  },
  "objekt-hausmeister": {
    module: "objekt-still",
    progress: 0,
    shot: "hausmeister",
    poster: "/3d/objekt-hausmeister.webp",
    ...STAGE,
    alt: "Modell: Eine Person schiebt eine Mülltonne an die Straße. Drei weitere Tonnen stehen schon dort.",
  },
  "objekt-raeumen": {
    module: "objekt-still",
    progress: 0,
    shot: "raeumen",
    poster: "/3d/objekt-raeumen.webp",
    ...STAGE,
    alt: "Modell: Vor dem Gebäude steht ein Container mit alten Möbeln. Eine Person bringt Kartons mit der Sackkarre.",
  },
  raffstore: {
    module: "raffstore",
    progress: 0,
    poster: "/3d/raffstore.webp",
    ...PIECE,
    alt: "Modell: Fenster mit Raffstore. Eine Person reinigt die Lamellen mit einer weichen Bürste an der Stange.",
  },
} as const;

export type SceneId = keyof typeof SCENES;
/** Wo im Bild gearbeitet wird. So bleibt die Person auch in einem schmalen Ausschnitt zu sehen. */
const BLICK: Partial<Record<SceneId, string>> = {
  "objekt-unterhalt": "60%",
  "objekt-innen": "60%",
  "objekt-treppenhaus": "46%",
  "objekt-fenster": "38%",
  "objekt-lamellen": "36%",
  "objekt-fassade": "47%",
  "objekt-grund": "46%",
  "objekt-gruen": "56%",
  "objekt-hausmeister": "40%",
  "objekt-raeumen": "34%",
  "objekt-winter": "45%",
};
/** Ausschnitt, wenn das Standbild eine Fläche füllt: Freie Modelle stehen in der Mitte, Nahansichten dort, wo gearbeitet wird. */
export const sceneAusschnitt = (id: SceneId) => (SCENES[id].fit === "frei" ? "50% 50%" : `${BLICK[id] ?? "0"} 50%`);
/** Nahansicht einer Ansicht, falls sie eine hat. */
export function sceneShot(id: SceneId): ObjektShot | undefined {
  const s = SCENES[id];
  return "shot" in s ? s.shot : undefined;
}
export type SceneModuleId = (typeof SCENES)[SceneId]["module"];
export const SCENE_IDS = Object.keys(SCENES) as SceneId[];
