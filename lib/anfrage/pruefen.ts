import {
  FLAECHEN,
  HOEHEN,
  INTERVALLE,
  KANAELE,
  LEISTUNGEN,
  OBJEKTARTEN,
  STARTS,
  ZEITEN,
  type Kanal,
  type Wahl,
} from "@/lib/anfrage/felder";

/**
 * Prüfung der Formulare. Dieselbe Prüfung läuft im Browser und auf dem Server.
 */
export type AnfrageDaten = {
  leistungen: string[];
  objektart: string;
  ort: string;
  flaeche: string;
  etagen: string;
  wohnungen: string;
  anzahl: string;
  hoehe: string;
  intervall: string;
  start: string;
  nachricht: string;
  name: string;
  firma: string;
  kanal: Kanal;
  email: string;
  telefon: string;
  zeit: string;
};

export type RueckrufDaten = { name: string; telefon: string; zeit: string; thema: string };
export type BewerbungDaten = { name: string; telefon: string; email: string; text: string };

export type Fehler = Record<string, string>;
type Ergebnis<T> = { daten: T; fehler: Fehler };

/** Welches Feld in welchem Schritt des Formulars steht. */
export const SCHRITT_VON: Record<string, 1 | 2 | 3> = {
  leistungen: 1,
  objektart: 1,
  ort: 1,
  dateien: 2,
  name: 3,
  email: 3,
  telefon: 3,
};

function text(fd: FormData, feld: string, max: number): string {
  const v = fd.get(feld);
  return typeof v === "string" ? v.replace(/\r\n/g, "\n").trim().slice(0, max) : "";
}

/** Einzeilig: Umbrüche und Steuerzeichen fallen weg. Wichtig für Betreffzeilen. */
function zeile(fd: FormData, feld: string, max: number): string {
  return text(fd, feld, max * 2)
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function auswahl(fd: FormData, feld: string, liste: readonly Wahl[]): string {
  const v = text(fd, feld, 60);
  return liste.some((w) => w.value === v) ? v : "";
}

export function istEmail(v: string): boolean {
  return v.length <= 254 && /^[^\s@<>"(),;:]+@[^\s@<>"(),;:]+\.[^\s@<>"(),;:.]{2,}$/.test(v);
}

export function istTelefon(v: string): boolean {
  const ziffern = v.replace(/\D/g, "").length;
  return ziffern >= 6 && ziffern <= 17 && /^[\d\s()+/.-]+$/.test(v);
}

const NAME = "Bitte geben Sie Ihren Namen ein.";
const TELEFON = "Bitte geben Sie eine Telefonnummer mit Vorwahl ein, zum Beispiel 07431 123456.";
const EMAIL = "Bitte prüfen Sie die E-Mail-Adresse. Beispiel: name@beispiel.de";

export function pruefeAnfrage(fd: FormData): Ergebnis<AnfrageDaten> {
  const daten: AnfrageDaten = {
    leistungen: LEISTUNGEN.map((l) => l.value as string).filter((v) => fd.getAll("leistungen").includes(v)),
    objektart: auswahl(fd, "objektart", OBJEKTARTEN),
    ort: zeile(fd, "ort", 80),
    flaeche: auswahl(fd, "flaeche", FLAECHEN),
    etagen: zeile(fd, "etagen", 20),
    wohnungen: zeile(fd, "wohnungen", 20),
    anzahl: zeile(fd, "anzahl", 80),
    hoehe: auswahl(fd, "hoehe", HOEHEN),
    intervall: auswahl(fd, "intervall", INTERVALLE),
    start: auswahl(fd, "start", STARTS),
    nachricht: text(fd, "nachricht", 2000),
    name: zeile(fd, "name", 120),
    firma: zeile(fd, "firma", 160),
    kanal: (auswahl(fd, "kanal", KANAELE) || "email") as Kanal,
    email: zeile(fd, "email", 254),
    telefon: zeile(fd, "telefon", 40),
    zeit: auswahl(fd, "zeit", ZEITEN),
  };
  const fehler: Fehler = {};
  if (!daten.leistungen.length) fehler.leistungen = "Bitte wählen Sie mindestens eine Leistung aus.";
  if (!daten.objektart) fehler.objektart = "Bitte wählen Sie aus, um was für ein Gebäude es geht.";
  if (daten.ort.length < 2) fehler.ort = "Bitte geben Sie Ort oder Postleitzahl ein, zum Beispiel 72469.";
  if (daten.name.length < 2) fehler.name = NAME;
  if (daten.email ? !istEmail(daten.email) : daten.kanal === "email") fehler.email = EMAIL;
  if (daten.telefon ? !istTelefon(daten.telefon) : daten.kanal !== "email") fehler.telefon = TELEFON;
  return { daten, fehler };
}

export function pruefeRueckruf(fd: FormData): Ergebnis<RueckrufDaten> {
  const daten: RueckrufDaten = {
    name: zeile(fd, "name", 120),
    telefon: zeile(fd, "telefon", 40),
    zeit: auswahl(fd, "zeit", ZEITEN),
    thema: zeile(fd, "thema", 300),
  };
  const fehler: Fehler = {};
  if (daten.name.length < 2) fehler.name = NAME;
  if (!istTelefon(daten.telefon)) fehler.telefon = TELEFON;
  return { daten, fehler };
}

export function pruefeBewerbung(fd: FormData): Ergebnis<BewerbungDaten> {
  const daten: BewerbungDaten = {
    name: zeile(fd, "name", 120),
    telefon: zeile(fd, "telefon", 40),
    email: zeile(fd, "email", 254),
    text: text(fd, "text", 4000),
  };
  const fehler: Fehler = {};
  if (daten.name.length < 2) fehler.name = NAME;
  if (!istTelefon(daten.telefon)) fehler.telefon = TELEFON;
  if (daten.email && !istEmail(daten.email)) fehler.email = EMAIL;
  if (daten.text.length < 10) fehler.text = "Bitte schreiben Sie ein paar Sätze über sich.";
  return { daten, fehler };
}

/** Hinweise auf Werbung oder Bots. Solche Anfragen werden markiert, nicht gelöscht. */
export function spamHinweise(fd: FormData): string[] {
  const hinweise: string[] = [];
  if (text(fd, "zusatz", 100)) hinweise.push("verstecktes Feld ausgefüllt");
  const dauer = Number(text(fd, "dauer", 12));
  if (dauer > 0 && dauer < 3000) hinweise.push("in weniger als drei Sekunden gesendet");
  const alles = ["nachricht", "thema", "text", "name", "firma"].map((f) => text(fd, f, 4000)).join(" ");
  if ((alles.match(/https?:\/\/|www\./gi) ?? []).length > 1) hinweise.push("mehrere Links im Text");
  return hinweise;
}
