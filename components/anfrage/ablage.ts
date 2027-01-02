import { verkleinere } from "@/components/anfrage/fotos";
import { MAX_BYTES, MAX_DATEIEN } from "@/lib/anfrage/felder";

/**
 * Ausgewählte Fotos und PDF. Eine Ablage für die ganze Website, nur im Arbeitsspeicher dieses Tabs.
 * So gehen sie nicht verloren, wenn jemand kurz auf eine andere Seite geht.
 */
export type Datei = { id: number; file: File; vorschau: string };
export type Ablage = {
  dateien: readonly Datei[];
  /** So viele Dateien werden gerade noch vorbereitet. */
  offen: number;
  hinweis: string;
};

export const LEERE_ABLAGE: Ablage = { dateien: [], offen: 0, hinweis: "" };

/** Excel, Word und Ähnliches. Solche Dateien können Programme enthalten, deshalb nehmen wir sie nicht an. */
const BUERODATEI = /\.(xls[xmb]?|doc[xm]?|csv|od[st]|numbers|pages|rtf)$/i;

let ablage = LEERE_ABLAGE;
let nummer = 0;
/** Zählt mit jeder abgeschickten Anfrage weiter. Ein Foto, das erst danach fertig wird, gehört nicht in die nächste. */
let runde = 0;
let schlange: Promise<unknown> = Promise.resolve();
const hoerer = new Set<() => void>();

function setze(neu: Partial<Ablage>) {
  ablage = { ...ablage, ...neu };
  hoerer.forEach((h) => h());
}

export const liesAblage = () => ablage;
export function beobachteAblage(h: () => void) {
  hoerer.add(h);
  return () => {
    hoerer.delete(h);
  };
}

async function bereiteVor(file: File, fuer: number) {
  if (fuer !== runde) return;
  const klein = await verkleinere(file).catch(() => null);
  if (fuer !== runde) return;
  let hinweis = ablage.hinweis;
  if (klein) {
    if (ablage.dateien.length >= MAX_DATEIEN) hinweis = `Es sind höchstens ${MAX_DATEIEN} Dateien möglich.`;
    else if (ablage.dateien.reduce((summe, d) => summe + d.file.size, klein.size) > MAX_BYTES) hinweis = `„${file.name}“ passt nicht mehr dazu. Zusammen sind 9 MB möglich.`;
    else setze({ dateien: [...ablage.dateien, { id: ++nummer, file: klein, vorschau: klein.type === "application/pdf" ? "" : URL.createObjectURL(klein) }] });
  } else {
    const was = BUERODATEI.test(file.name) ? "Bitte speichern Sie die Liste oder den Text als PDF." : "Bitte wählen Sie ein Foto (JPG, PNG) oder ein PDF. Die Anfrage geht auch ohne Foto.";
    hinweis = `„${file.name}“ können wir nicht lesen. ${was}`;
  }
  setze({ offen: ablage.offen - 1, hinweis });
}

/** Nimmt neue Dateien an. Sie werden nacheinander vorbereitet, auch wenn währenddessen weitere dazukommen. */
export function fuegeHinzu(neu: readonly File[]) {
  if (!neu.length) return;
  setze({ offen: ablage.offen + neu.length, hinweis: "" });
  const fuer = runde;
  for (const file of neu) schlange = schlange.then(() => bereiteVor(file, fuer));
}

export function entferne(id: number) {
  const weg = ablage.dateien.find((d) => d.id === id);
  if (weg?.vorschau) URL.revokeObjectURL(weg.vorschau);
  setze({ dateien: ablage.dateien.filter((d) => d.id !== id), hinweis: "" });
}

/** Wartet, bis alle Dateien vorbereitet sind. `hinweis` nennt eine Datei, mit der es dabei nicht geklappt hat. */
export async function fertigeDateien(): Promise<{ dateien: File[]; hinweis: string }> {
  const bekannt = ablage.hinweis;
  // Kommen beim Warten noch Dateien dazu, zählen sie mit.
  let bis: unknown;
  do {
    bis = schlange;
    await bis;
  } while (bis !== schlange);
  return { dateien: ablage.dateien.map((d) => d.file), hinweis: ablage.hinweis === bekannt ? "" : ablage.hinweis };
}

/** Nach dem Absenden. */
export function leereAblage() {
  runde++;
  ablage.dateien.forEach((d) => d.vorschau && URL.revokeObjectURL(d.vorschau));
  setze(LEERE_ABLAGE);
}
