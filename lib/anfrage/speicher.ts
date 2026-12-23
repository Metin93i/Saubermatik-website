import { randomInt } from "node:crypto";
import { mkdir, readFile, readdir, rename, rm, stat, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { AUFBEWAHRUNG_TAGE } from "@/lib/anfrage/felder";
import type { AnfrageDaten, BewerbungDaten, RueckrufDaten } from "@/lib/anfrage/pruefen";

/**
 * Ablage der Anfragen auf der Platte. Erst speichern, dann verschicken.
 *
 * Ein Ordner je Zustand. Eine Anfrage wandert von Ordner zu Ordner:
 *   versand/   wird gerade verschickt
 *   offen/     Versand fehlgeschlagen, wird später wiederholt
 *   gesendet/  erledigt
 * Nach AUFBEWAHRUNG_TAGE wird jede Anfrage gelöscht, auch eine nicht verschickte.
 * Verschieben ist ein einziger Schritt. So kann auch bei mehreren Prozessen (PM2-Cluster)
 * immer nur einer eine Anfrage verschicken.
 *
 * Der Ordner liegt außerhalb von Repository und Website. Pfad: LEAD_DATA_DIR oder ~/saubermatik-daten.
 */
export type Anhang = { datei: string; name: string; typ: string; bytes: number };

export type Eintrag = {
  nr: string;
  eingang: string;
  hinweise: string[];
  anhaenge: Anhang[];
  quelle?: string;
} & (
  | { art: "anfrage"; daten: AnfrageDaten }
  | { art: "rueckruf"; daten: RueckrufDaten }
  | { art: "bewerbung"; daten: BewerbungDaten }
);

export type Ordner = "versand" | "offen" | "gesendet";

/** Nach dieser Zeit gilt ein Versand als abgebrochen. */
const VERSAND_HAENGT_MS = 10 * 60_000;

const NUMMER = /^SM-\d{6}-[A-Z2-9]{4}$/;
export const istNummer = (nr: string) => NUMMER.test(nr);

function wurzel(): string {
  return process.env.LEAD_DATA_DIR?.trim() || path.join(/* turbopackIgnore: true */ homedir(), "saubermatik-daten");
}
const pfad = (...teile: string[]) => path.join(/* turbopackIgnore: true */ wurzel(), ...teile);
const jsonPfad = (ordner: Ordner, nr: string) => pfad(ordner, `${nr}.json`);
const dateienPfad = (nr: string) => pfad("dateien", nr);

/** Vorgangsnummer: Datum und vier zufällige Zeichen ohne leicht verwechselbare (0, O, 1, I). */
export function neueNummer(jetzt = new Date()): string {
  const [jahr, monat, tag] = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(jetzt).split("-");
  const zeichen = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rest = Array.from({ length: 4 }, () => zeichen[randomInt(zeichen.length)]).join("");
  return `SM-${jahr.slice(2)}${monat}${tag}-${rest}`;
}

async function schreibe(ordner: Ordner, eintrag: Eintrag) {
  const ziel = jsonPfad(ordner, eintrag.nr);
  await writeFile(`${ziel}.neu`, JSON.stringify(eintrag, null, 2), { mode: 0o600 });
  await rename(`${ziel}.neu`, ziel);
}

/** Legt eine Anfrage mit Anhängen ab. Wirft einen Fehler, wenn das nicht geht. */
export async function speichere(eintrag: Eintrag, inhalte: readonly Uint8Array[]): Promise<void> {
  for (const o of ["versand", "offen", "gesendet"]) await mkdir(pfad(o), { recursive: true, mode: 0o700 });
  if (inhalte.length) {
    await mkdir(dateienPfad(eintrag.nr), { recursive: true, mode: 0o700 });
    await Promise.all(inhalte.map((inhalt, i) => writeFile(path.join(dateienPfad(eintrag.nr), eintrag.anhaenge[i].datei), inhalt, { mode: 0o600 })));
  }
  await schreibe("versand", eintrag);
}

/** Verschiebt eine Anfrage. `false`, wenn ein anderer Prozess schneller war. */
export async function verschiebe(nr: string, von: Ordner, nach: Ordner): Promise<boolean> {
  try {
    await rename(jsonPfad(von, nr), jsonPfad(nach, nr));
    return true;
  } catch {
    return false;
  }
}

export async function lies(ordner: Ordner, nr: string): Promise<Eintrag | null> {
  try {
    return JSON.parse(await readFile(jsonPfad(ordner, nr), "utf8")) as Eintrag;
  } catch {
    return null;
  }
}

export async function liesAnhang(nr: string, datei: string): Promise<Buffer> {
  return readFile(path.join(dateienPfad(nr), datei));
}

async function nummern(ordner: Ordner): Promise<string[]> {
  try {
    return (await readdir(pfad(ordner))).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).filter(istNummer);
  } catch {
    return [];
  }
}

async function alterMs(ordner: Ordner, nr: string): Promise<number> {
  try {
    return Date.now() - (await stat(jsonPfad(ordner, nr))).mtimeMs;
  } catch {
    return 0;
  }
}

/** Nummern, deren Versand noch aussteht. Hängengebliebene kommen zurück in „offen“. */
export async function offeneNummern(): Promise<string[]> {
  for (const nr of await nummern("versand")) {
    if ((await alterMs("versand", nr)) > VERSAND_HAENGT_MS) await verschiebe(nr, "versand", "offen");
  }
  return nummern("offen");
}

/**
 * Wie viele Anfragen heute schon vor dieser mit derselben E-Mail-Adresse kamen. Schutz vor Missbrauch.
 * Zählt auch, was gerade noch verschickt wird. Sonst kämen viele gleichzeitige Anfragen am Limit vorbei.
 */
export async function fruehereHeute(nr: string, eingang: string, email: string): Promise<number> {
  const tag = nr.slice(0, 9);
  const fruehere = new Set<string>();
  for (const ordner of ["versand", "offen", "gesendet"] as const) {
    for (const andere of await nummern(ordner)) {
      if (andere === nr || !andere.startsWith(tag)) continue;
      const e = await lies(ordner, andere);
      if (e?.art !== "anfrage" || e.hinweise.length || e.daten.email.toLowerCase() !== email.toLowerCase()) continue;
      if (e.eingang < eingang || (e.eingang === eingang && andere < nr)) fruehere.add(andere);
    }
  }
  return fruehere.size;
}

/** Trägt die Antwort von der Dankeseite nach. `null`, wenn es die Anfrage nicht gibt oder schon eine Antwort da ist. */
export async function ergaenzeQuelle(nr: string, quelle: string): Promise<Eintrag | null> {
  for (const ordner of ["gesendet", "offen"] as const) {
    const eintrag = await lies(ordner, nr);
    if (!eintrag) continue;
    if (eintrag.quelle) return null;
    const neu = { ...eintrag, quelle };
    await schreibe(ordner, neu);
    return neu;
  }
  return null;
}

/** Löscht Anfragen samt Anhängen nach Ablauf der Frist. */
export async function raeumeAuf(): Promise<number> {
  let n = 0;
  for (const ordner of ["gesendet", "offen"] as const) {
    for (const nr of await nummern(ordner)) {
      const eintrag = await lies(ordner, nr);
      const alt = eintrag && Date.now() - Date.parse(eintrag.eingang) > AUFBEWAHRUNG_TAGE * 86_400_000;
      if (!alt) continue;
      await rm(dateienPfad(nr), { recursive: true, force: true });
      await rm(jsonPfad(ordner, nr), { force: true });
      n++;
    }
  }
  return n;
}
