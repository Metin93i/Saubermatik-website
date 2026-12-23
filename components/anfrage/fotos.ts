import { KOPF_BYTES, dateiart } from "@/lib/anfrage/dateien";

const MAX_KANTE = 2000;

/**
 * Verkleinert ein Foto im Browser, bevor es verschickt wird.
 * Dabei fallen Ort und Gerät aus den Bilddaten weg. PDF bleibt, wie es ist.
 * Wirft einen Fehler, wenn der Browser die Datei nicht lesen kann.
 */
export async function verkleinere(datei: File): Promise<File> {
  const art = dateiart(new Uint8Array(await datei.slice(0, KOPF_BYTES).arrayBuffer()));
  if (art?.endung === "pdf") return datei.type === "application/pdf" ? datei : new File([datei], datei.name, { type: "application/pdf" });
  const url = URL.createObjectURL(datei);
  try {
    const bild = new Image();
    bild.src = url;
    await bild.decode();
    const faktor = Math.min(1, MAX_KANTE / Math.max(bild.naturalWidth, bild.naturalHeight));
    const flaeche = document.createElement("canvas");
    flaeche.width = Math.round(bild.naturalWidth * faktor);
    flaeche.height = Math.round(bild.naturalHeight * faktor);
    const stift = flaeche.getContext("2d");
    if (!stift) throw new Error("Kein Zeichenbereich");
    stift.fillStyle = "#fff";
    stift.fillRect(0, 0, flaeche.width, flaeche.height);
    stift.drawImage(bild, 0, 0, flaeche.width, flaeche.height);
    const blob = await new Promise<Blob | null>((fertig) => flaeche.toBlob(fertig, "image/jpeg", 0.82));
    if (!blob) throw new Error("Bild nicht lesbar");
    return new File([blob], `${datei.name.replace(/\.[^.]*$/, "")}.jpg`, { type: "image/jpeg" });
  } finally {
    URL.revokeObjectURL(url);
  }
}
