/** Sagt offen, dass ein Bild kein Foto ist. Steht an jedem großen Modell. */
export function Hinweis3D() {
  return <p className="bildhinweis">3D-Modell, mit KI erstellt</p>;
}

/** Das Gegenstück für eigene Aufnahmen. Steht an großen Fotos ohne Bildzeile, links unten. Rechts unten steht oft eine Person. */
export function HinweisFoto() {
  return <p className="bildhinweis bildhinweis--foto">Echtes Foto von unserem Einsatz</p>;
}
