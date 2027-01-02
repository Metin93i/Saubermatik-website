import { randomInt } from "node:crypto";
import { accessSync } from "node:fs";
import { access, constants, mkdir, readFile, readdir, rename, rm, stat, writeFile } from "node:fs/promises";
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
 *   defekt/    Datei nicht lesbar, da muss ein Mensch nachsehen
 * Nach AUFBEWAHRUNG_TAGE wird alles gelöscht, was zu einer Anfrage gehört, auch wenn sie nie verschickt wurde.
 * Verschieben ist ein einziger Schritt. So kann auch bei mehreren Prozessen (PM2-Cluster)
 * immer nur einer eine Anfrage verschicken.
 *
 * Der Ordner liegt außerhalb von Repository und Website. Reihenfolge: LEAD_DATA_DIR, dann der Ordner auf unserem Server,
 * sonst ~/saubermatik-daten.
 */
export type Anhang = { datei: string; name: string; typ: string; bytes: number };

export type Eintrag = {
  nr: string;
  eingang: string;
  hinweise: string[];
  anhaenge: Anhang[];
  /** Von dieser Seite unserer Website aus wurde das Formular geöffnet. */
  seite?: string;
  /** Antwort auf die Frage nach dem Absenden: Wie sind Sie auf uns gekommen? */
  quelle?: string;
  /** Die E-Mail an das Büro ist raus. Dann fehlt höchstens noch die Bestätigung an den Kunden. */
  imBuero?: true;
} & (
  | { art: "anfrage"; daten: AnfrageDaten }
  | { art: "rueckruf"; daten: RueckrufDaten }
  | { art: "bewerbung"; daten: BewerbungDaten }
);

const ORDNER = ["versand", "offen", "gesendet", "defekt"] as const;
export type Ordner = (typeof ORDNER)[number];

/** Nach dieser Zeit gilt ein Versand als abgebrochen. */
const VERSAND_HAENGT_MS = 10 * 60_000;
export const TAG_MS = 24 * 60 * 60_000;

const NUMMER = /^SM-\d{6}-[A-Z2-9]{4}$/;
export const istNummer = (nr: string) => NUMMER.test(nr);

/** Dieser Ordner gehört auf dem Server dem Benutzer der Website und ist Teil der täglichen Sicherung. */
const SERVER_ORDNER = "/var/lib/saubermatik-web/daten";

function finde(): string {
  const eigener = process.env.LEAD_DATA_DIR?.trim();
  if (eigener) return eigener;
  try {
    accessSync(/* turbopackIgnore: true */ SERVER_ORDNER, constants.W_OK);
    return SERVER_ORDNER;
  } catch {
    return path.join(/* turbopackIgnore: true */ homedir(), "saubermatik-daten");
  }
}

let gefunden: string | undefined;
const wurzel = () => (gefunden ??= finde());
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

export async function schreibe(ordner: Ordner, eintrag: Eintrag): Promise<void> {
  const ziel = jsonPfad(ordner, eintrag.nr);
  // flush: Erst wenn die Daten wirklich auf der Platte sind, bekommt die Datei ihren Namen. So ist sie auch nach einem Stromausfall ganz.
  await writeFile(`${ziel}.neu`, JSON.stringify(eintrag, null, 2), { mode: 0o600, flush: true });
  await rename(`${ziel}.neu`, ziel);
}

/** Legt die Ordner an und prüft, ob der Server dort schreiben darf. Wirft einen Fehler, wenn nicht. */
export async function bereiteAblageVor(): Promise<void> {
  for (const o of ORDNER) await mkdir(pfad(o), { recursive: true, mode: 0o700 });
  await access(pfad("versand"), constants.W_OK);
}

/** Legt eine Anfrage mit Anhängen ab. Wirft einen Fehler, wenn das nicht geht. Dann bleiben auch keine Fotos zurück. */
export async function speichere(eintrag: Eintrag, inhalte: readonly Uint8Array[]): Promise<void> {
  try {
    await bereiteAblageVor();
    if (inhalte.length) {
      await mkdir(dateienPfad(eintrag.nr), { recursive: true, mode: 0o700 });
      await Promise.all(inhalte.map((inhalt, i) => writeFile(path.join(dateienPfad(eintrag.nr), eintrag.anhaenge[i].datei), inhalt, { mode: 0o600 })));
    }
    await schreibe("versand", eintrag);
  } catch (fehler) {
    for (const rest of [dateienPfad(eintrag.nr), `${jsonPfad("versand", eintrag.nr)}.neu`]) {
      await rm(rest, { recursive: true, force: true }).catch(() => undefined);
    }
    throw fehler;
  }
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

/** Wie lange die Anfrage schon in diesem Ordner liegt. Beim Verschieben beginnt die Zeit neu. */
async function liegtSeitMs(ordner: Ordner, nr: string): Promise<number> {
  try {
    return Date.now() - (await stat(jsonPfad(ordner, nr))).ctimeMs;
  } catch {
    return 0;
  }
}

/** Nummern, deren Versand noch aussteht. Hängengebliebene kommen zurück in „offen“. */
export async function offeneNummern(): Promise<string[]> {
  for (const nr of await nummern("versand")) {
    if ((await liegtSeitMs("versand", nr)) > VERSAND_HAENGT_MS) await verschiebe(nr, "versand", "offen");
  }
  return nummern("offen");
}

/** Anfragen, von denen das Büro noch nichts weiß, obwohl sie schon länger als `ms` da sind. */
export async function ungelesenSeit(ms: number): Promise<string[]> {
  const liste: string[] = [];
  for (const ordner of ["versand", "offen"] as const) {
    for (const nr of await nummern(ordner)) {
      const e = await lies(ordner, nr);
      if (e && !e.imBuero && Date.now() - Date.parse(e.eingang) > ms) liste.push(nr);
    }
  }
  return liste;
}

/** Anfragen, deren Datei nicht lesbar ist. */
export const defekte = () => nummern("defekt");

/** Dasselbe Postfach, auch wenn hinter dem Namen ein „+irgendwas“ steht. Sonst ließe sich die Grenze umgehen. */
export function postfach(email: string): string {
  const [name, domain = ""] = email.toLowerCase().split("@");
  const kurz = name.split("+")[0];
  return `${domain === "gmail.com" || domain === "googlemail.com" ? kurz.replaceAll(".", "") : kurz}@${domain}`;
}

/** Platz, den alle Anhänge zusammen auf der Platte belegen. */
export async function anhaengeBytes(): Promise<number> {
  let summe = 0;
  for (const nr of await readdir(pfad("dateien")).catch(() => [])) {
    for (const datei of await readdir(dateienPfad(nr)).catch(() => [])) summe += (await stat(path.join(dateienPfad(nr), datei)).catch(() => ({ size: 0 }))).size;
  }
  return summe;
}

/**
 * Wie viele Anfragen heute schon vor dieser mit derselben E-Mail-Adresse kamen. Schutz vor Missbrauch.
 * `alle` zählt Bestätigungen über alle Adressen. Je Adresse höchstens `jeAdresse`, mehr wird nicht verschickt.
 * Zählt auch, was gerade noch verschickt wird. Sonst kämen viele gleichzeitige Anfragen am Limit vorbei.
 */
export async function fruehereHeute(nr: string, eingang: string, email: string, jeAdresse: number): Promise<{ anAdresse: number; alle: number }> {
  const tag = nr.slice(0, 9);
  const gesehen = new Map<string, string>(); // Nummer → Postfach. Eine Anfrage zählt nur einmal, auch wenn sie gerade den Ordner wechselt.
  for (const ordner of ["versand", "offen", "gesendet"] as const) {
    for (const andere of await nummern(ordner)) {
      if (andere === nr || !andere.startsWith(tag)) continue;
      const e = await lies(ordner, andere);
      if (e?.art !== "anfrage" || e.hinweise.length || !e.daten.email) continue;
      if (e.eingang > eingang || (e.eingang === eingang && andere > nr)) continue;
      gesehen.set(andere, postfach(e.daten.email));
    }
  }
  const jePostfach = new Map<string, number>();
  for (const fach of gesehen.values()) jePostfach.set(fach, (jePostfach.get(fach) ?? 0) + 1);
  const alle = [...jePostfach.values()].reduce((summe, n) => summe + Math.min(n, jeAdresse), 0);
  return { anAdresse: jePostfach.get(postfach(email)) ?? 0, alle };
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

/**
 * Löscht nach Ablauf der Frist alles, was zu einer Anfrage gehört.
 * Das Datum steht in der Nummer. Deshalb werden auch Fotos ohne Anfrage und kaputte Dateien gefunden.
 * Gibt die Nummern zurück, die nie im Büro angekommen sind.
 */
export async function raeumeAuf(): Promise<string[]> {
  const grenze = Date.now() - AUFBEWAHRUNG_TAGE * TAG_MS;
  const verloren: string[] = [];
  for (const ordner of [...ORDNER, "dateien"]) {
    for (const name of await readdir(pfad(ordner)).catch(() => [])) {
      const [, jahr, monat, tag] = /^SM-(\d{2})(\d{2})(\d{2})-/.exec(name) ?? [];
      // Die Frist beginnt am Ende des Eingangstags.
      if (!jahr || Date.UTC(2000 + Number(jahr), Number(monat) - 1, Number(tag) + 1) > grenze) continue;
      await rm(pfad(ordner, name), { recursive: true, force: true });
      if (ordner !== "gesendet" && ordner !== "dateien") verloren.push(name.slice(0, 14));
    }
  }
  return verloren;
}
