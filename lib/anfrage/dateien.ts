export type Dateiart = { typ: string; endung: "jpg" | "png" | "webp" | "pdf" };

/** So viel vom Anfang einer Datei reicht, um sie zu erkennen. Manche PDF haben Druckerdaten vor dem eigentlichen Anfang. */
export const KOPF_BYTES = 1024;

/** Erkennt Fotos und PDF am Inhalt. Name und Angabe des Browsers zählen nicht. Läuft im Browser und auf dem Server. */
export function dateiart(inhalt: Uint8Array): Dateiart | null {
  const kopf = String.fromCharCode(...inhalt.subarray(0, KOPF_BYTES));
  if (kopf.startsWith("\xff\xd8\xff")) return { typ: "image/jpeg", endung: "jpg" };
  if (kopf.startsWith("\x89PNG")) return { typ: "image/png", endung: "png" };
  if (kopf.startsWith("RIFF") && kopf.slice(8, 12) === "WEBP") return { typ: "image/webp", endung: "webp" };
  if (kopf.includes("%PDF-")) return { typ: "application/pdf", endung: "pdf" };
  return null;
}
