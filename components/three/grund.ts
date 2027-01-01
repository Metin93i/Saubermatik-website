import type { SceneId } from "./scenes";

/** Farbe hinter dem Modell. Dieselben Töne wie im Rundgang auf der Startseite. */
const GRUND: Partial<Record<SceneId, string>> = {
  "objekt-glas": "#d9e8f1",
  "objekt-fenster": "#d9e8f1",
  "objekt-lamellen": "#d9e8f1",
  "objekt-fassade": "#d9e8f1",
  raffstore: "#d9e8f1",
  "objekt-gruen": "#dfe8d8",
  "objekt-winter": "#cbd8e2",
  "objekt-melden": "#dbe8f3",
};
const GRUND_INNEN = "#e4e4de";

export const grundfarbe = (scene: SceneId): string => GRUND[scene] ?? GRUND_INNEN;
