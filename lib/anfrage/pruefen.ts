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
  wunsch: string;
  gebaeude: string;
  flaeche: string;
  haeuser: string;
  etagen: string;
  wohnungen: string;
  anzahl: string;
  hoehe: string;
  aussen: string;
  raeumen: string;
  intervall: string;
  start: string;
  termin: string;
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

/** Zeichen, die niemand sieht. Sie kommen beim Kopieren mit und machen Adressen und Nummern unbrauchbar. */
const UNSICHTBAR = /[\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g;

/** Einzeilig: Umbrüche, Steuerzeichen und unsichtbare Zeichen fallen weg. Wichtig für Betreffzeilen. */
function zeile(fd: FormData, feld: string, max: number): string {
  return text(fd, feld, max * 2)
    .replace(UNSICHTBAR, "")
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function auswahl(fd: FormData, feld: string, liste: readonly Wahl[]): string {
  const v = text(fd, feld, 60);
  return liste.some((w) => w.value === v) ? v : "";
}

/** Eine Domain mit Umlaut wird so geschrieben, wie Mail-Dienste sie verstehen: müller.de wird zu xn--mller-kva.de. */
function emailAus(fd: FormData): string {
  const v = zeile(fd, "email", 254).replace(/\s/g, "");
  const [vorn, domain, ...rest] = v.split("@");
  if (!domain || rest.length || /^[\x20-\x7e]+$/.test(domain)) return v;
  try {
    return `${vorn}@${new URL(`https://${domain}`).hostname}`;
  } catch {
    return v;
  }
}

/** Striche, die nur so aussehen wie ein Bindestrich, werden zu einem. */
const telefonAus = (fd: FormData) => zeile(fd, "telefon", 60).replace(/[\u2010-\u2015\u2212]/g, "-");

/**
 * Streng, denn der Mail-Dienst lehnt kaputte Adressen ab: vorn nur einfache Zeichen,
 * keine zwei Punkte hintereinander und kein Punkt am Rand.
 */
export function istEmail(v: string): boolean {
  if (v.length > 254 || v.indexOf("@") > 64) return false;
  return /^[\w!#$%&'*+/=?^`{|}~-]+(\.[\w!#$%&'*+/=?^`{|}~-]+)*@([a-z\d]([a-z\d-]{0,61}[a-z\d])?\.)+[a-z]([a-z\d-]{0,61}[a-z\d])$/i.test(v);
}

/** Findet die Nummer auch in „0151 2345678 (ab 17 Uhr)“. Mindestens sechs Ziffern. */
export const TELEFONNUMMER = /[+(]?\d(?:[\s()/.-]*\d){5,}/;

/**
 * Eine vollständige Nummer mit Vorwahl. Sie ist oft der einzige Weg zurück zum Kunden.
 * Vorn steht 0, + oder 49. Danach hat eine deutsche Handynummer mindestens zehn Ziffern. Beim Festnetz gibt es sehr kurze Nummern.
 */
export function istTelefon(v: string): boolean {
  const nummer = TELEFONNUMMER.exec(v)?.[0] ?? "";
  const ziffern = nummer.replace(/\D/g, "");
  if (!/^\(?[+0]/.test(nummer) && !/^49\d{8}/.test(ziffern)) return false;
  const rest = ziffern.replace(/^(?:0049|49|0)0?/, "");
  return rest.length >= (/^1[567]/.test(rest) ? 10 : 7);
}

const NAME = "Bitte geben Sie Ihren Namen ein.";
const TELEFON = "Bitte geben Sie eine Telefonnummer mit Vorwahl ein, zum Beispiel 07431 123456.";
const EMAIL_ODER_TELEFON = "Bitte geben Sie eine E-Mail-Adresse oder eine Telefonnummer mit Vorwahl ein.";
const EMAIL = "Bitte prüfen Sie die E-Mail-Adresse. Beispiel: name@beispiel.de";

export function pruefeAnfrage(fd: FormData): Ergebnis<AnfrageDaten> {
  const daten: AnfrageDaten = {
    leistungen: LEISTUNGEN.map((l) => l.value as string).filter((v) => fd.getAll("leistungen").includes(v)),
    objektart: auswahl(fd, "objektart", OBJEKTARTEN),
    ort: zeile(fd, "ort", 80),
    wunsch: zeile(fd, "wunsch", 300),
    gebaeude: zeile(fd, "gebaeude", 120),
    flaeche: auswahl(fd, "flaeche", FLAECHEN),
    haeuser: zeile(fd, "haeuser", 80),
    etagen: zeile(fd, "etagen", 80),
    wohnungen: zeile(fd, "wohnungen", 80),
    anzahl: zeile(fd, "anzahl", 80),
    hoehe: auswahl(fd, "hoehe", HOEHEN),
    aussen: zeile(fd, "aussen", 300),
    raeumen: zeile(fd, "raeumen", 300),
    intervall: auswahl(fd, "intervall", INTERVALLE),
    start: auswahl(fd, "start", STARTS),
    termin: zeile(fd, "termin", 80),
    nachricht: text(fd, "nachricht", 2000),
    name: zeile(fd, "name", 120),
    firma: zeile(fd, "firma", 160),
    kanal: (auswahl(fd, "kanal", KANAELE) || "email") as Kanal,
    email: emailAus(fd),
    telefon: telefonAus(fd),
    zeit: auswahl(fd, "zeit", ZEITEN),
  };
  // Wer nur eine Telefonnummer nennt, wird angerufen. Niemand soll an der vorgewählten E-Mail scheitern.
  if (daten.kanal === "email" && !daten.email && istTelefon(daten.telefon)) daten.kanal = "telefon";
  const fehler: Fehler = {};
  if (!daten.leistungen.length) fehler.leistungen = "Bitte wählen Sie mindestens eine Leistung aus.";
  if (!daten.objektart) fehler.objektart = "Bitte wählen Sie aus, um was für ein Gebäude es geht.";
  if (daten.ort.length < 2) fehler.ort = "Bitte geben Sie Ort oder Postleitzahl ein, zum Beispiel 72469.";
  if (daten.name.length < 2) fehler.name = NAME;
  if (daten.email ? !istEmail(daten.email) : daten.kanal === "email") fehler.email = daten.email ? EMAIL : EMAIL_ODER_TELEFON;
  // Eine freiwillige Nummer hält niemanden auf.
  if (daten.kanal !== "email" && !istTelefon(daten.telefon)) fehler.telefon = TELEFON;
  return { daten, fehler };
}

export function pruefeRueckruf(fd: FormData): Ergebnis<RueckrufDaten> {
  const daten: RueckrufDaten = {
    name: zeile(fd, "name", 120),
    telefon: telefonAus(fd),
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
    telefon: telefonAus(fd),
    email: emailAus(fd),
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
  const links = (...felder: string[]) => felder.reduce((n, f) => n + (text(fd, f, 4000).match(/https?:\/\/|www\./gi)?.length ?? 0), 0);
  // Ein Link in der Nachricht kann stimmen. In Name, Ort oder Anzahl hat er nichts zu suchen.
  if (
    links("nachricht", "thema", "text", "firma", "wunsch") > 1 ||
    links("name", "ort", "gebaeude", "haeuser", "etagen", "wohnungen", "anzahl", "aussen", "raeumen", "termin", "telefon")
  ) {
    hinweise.push("Links im Text");
  }
  return hinweise;
}

/** Die Seite unserer Website, von der aus jemand das Formular geöffnet hat. Alles, was nicht wie eine Adresse von uns aussieht, fällt weg. */
export function seiteAus(fd: FormData): string | undefined {
  const v = text(fd, "seite", 120);
  return /^\/[a-z0-9/-]*$/.test(v) ? v : undefined;
}
