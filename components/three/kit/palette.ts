/** Farbwelt der 3D-Modelle. Orange markiert, wo Saubermatik arbeitet. Blau gehört SecureOps. */
export const PAL = {
  /** Modellbaukarton. */
  board: "#f5f5f2",
  boardWarm: "#e9e8e3",
  /** Bodenplatte und Geländeschichten. */
  base: "#dfe2e1",
  path: "#cdd2d3",
  street: "#a9b0b3",
  frame: "#343a3f",
  glass: "#7f98a6",
  glassLight: "#b9cbd4",
  orange: "#f47920",
  lawn: "#b4bbaa",
  lawnLight: "#c3c9ba",
  crown: "#aab1a2",
  crownDark: "#959d8d",
  alu: "#bfc4c7",
  blue: "#0066b3",
  snow: "#ffffff",
  dust: "#cdc8bd",
} as const;

export type PaletteKey = keyof typeof PAL;
