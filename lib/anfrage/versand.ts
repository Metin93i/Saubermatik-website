import { Resend } from "resend";
import { AUFBEWAHRUNG_TAGE } from "@/lib/anfrage/felder";
import { mailAnBuero, mailBestaetigung, mailQuelle, type Mail } from "@/lib/anfrage/mails";
import {
  TAG_MS,
  bereiteAblageVor,
  defekte,
  fruehereHeute,
  lies,
  liesAnhang,
  offeneNummern,
  raeumeAuf,
  schreibe,
  ungelesenSeit,
  verschiebe,
  type Eintrag,
} from "@/lib/anfrage/speicher";

/** Absender: bei Resend bestätigte Domain. */
const VON_BUERO = "Saubermatik Anfragen <anfragen@mail.saubermatik-reinigung.de>";
const VON_KUNDE = "Saubermatik Reinigungsservice <anfragen@mail.saubermatik-reinigung.de>";

const MAX_BESTAETIGUNGEN_PRO_TAG = 3;
/** Deckel für alle Bestätigungen eines Tages. Schützt den guten Ruf der Absender-Adresse. */
const MAX_BESTAETIGUNGEN_GESAMT = 40;
const WIEDERHOLEN_MS = 10 * 60_000;
/** Liegt eine Anfrage länger, stimmt etwas nicht. */
const ALARM_MS = 30 * 60_000;

function env(...namen: string[]): string {
  for (const n of namen) {
    const v = process.env[n]?.trim();
    if (v) return v;
  }
  return "";
}

const bueroAdresse = () => env("LEAD_EMAIL_RECIPIENT", "LEAD_NOTIFICATION_EMAIL");
const eingerichtet = () => Boolean(env("RESEND_API_KEY") && bueroAdresse());

/** Im Protokoll stehen nur Nummer und Zustand, nie Namen oder Adressen. */
function protokoll(nr: string, meldung: string) {
  console.log(`[anfrage] ${nr}: ${meldung}`);
}

const grund = (fehler: unknown) => (fehler instanceof Error ? fehler.message : "unbekannt");

/** Der Mail-Dienst nimmt genau diese Nachricht nicht an. Noch einmal dasselbe zu senden hilft nicht. */
const abgelehnt = (fehler: unknown) => /^(validation_error|invalid_parameter|invalid_attachment|missing_required_field)$/.test(grund(fehler));

type Optionen = { an: string; von: string; antwortAn?: string; schluessel: string; anhaenge?: { filename: string; content: string }[] };

async function sende(mail: Mail, o: Optionen): Promise<void> {
  const resend = new Resend(env("RESEND_API_KEY"));
  const { error } = await resend.emails.send(
    { from: o.von, to: [o.an], subject: mail.subject, html: mail.html, text: mail.text, replyTo: o.antwortAn || undefined, attachments: o.anhaenge },
    // Gleicher Schlüssel heißt: Bei einer Wiederholung kommt die E-Mail nicht doppelt an.
    { idempotencyKey: o.schluessel },
  );
  // Schlüssel schon benutzt, Inhalt anders: Eine frühere Fassung ist bereits raus.
  if (error && error.name !== "invalid_idempotent_request") throw new Error(error.name);
}

/**
 * Nachricht an das Büro. Das Wichtigste ist, dass sie ankommt.
 * Lehnt der Dienst sie ab, fehlt beim nächsten Versuch, was der Grund sein kann: erst die Antwortadresse, dann die Anhänge.
 */
async function anBuero(e: Eintrag, inhalte?: readonly Uint8Array[]): Promise<void> {
  const an = (e.art === "bewerbung" && env("CAREER_EMAIL_RECIPIENT")) || bueroAdresse();
  if (!env("RESEND_API_KEY") || !an) throw new Error("E-Mail ist nicht eingerichtet");

  // Als Text (Base64). Als Zahlenliste wäre die Nachricht dreimal so groß.
  const anhaenge = await Promise.all(
    e.anhaenge.map(async (a, i) => ({ filename: a.name, content: (inhalte ? Buffer.from(inhalte[i]) : await liesAnhang(e.nr, a.datei)).toString("base64") })),
  );
  const kunde = "email" in e.daten ? e.daten.email : "";
  const versuche = [
    { schluessel: `${e.nr}-buero`, antwortAn: kunde, anhaenge },
    ...(kunde ? [{ schluessel: `${e.nr}-buero-ohne-antwort`, anhaenge }] : []),
    ...(anhaenge.length ? [{ schluessel: `${e.nr}-buero-ohne-anhang` }] : []),
  ];
  let letzter: unknown;
  for (const v of versuche) {
    try {
      return await sende(mailAnBuero(e, { ohneAnhang: anhaenge.length > 0 && !("anhaenge" in v) }), { an, von: VON_BUERO, ...v });
    } catch (fehler) {
      if (!abgelehnt(fehler)) throw fehler;
      letzter = fehler;
    }
  }
  throw letzter;
}

/** Wer bekommt eine Bestätigung? Alle Anfragen mit E-Mail-Adresse, außer es sieht nach Missbrauch aus. */
export function bekommtBestaetigung(e: Eintrag): e is Extract<Eintrag, { art: "anfrage" }> {
  return e.art === "anfrage" && Boolean(e.daten.email) && !e.hinweise.length;
}

/** Bestätigung an den Kunden. Nur wenige je Adresse und Tag. */
async function anKunde(e: Eintrag): Promise<void> {
  if (!bekommtBestaetigung(e)) return;
  const heute = await fruehereHeute(e.nr, e.eingang, e.daten.email, MAX_BESTAETIGUNGEN_PRO_TAG);
  if (heute.anAdresse >= MAX_BESTAETIGUNGEN_PRO_TAG || heute.alle >= MAX_BESTAETIGUNGEN_GESAMT) return;
  await sende(mailBestaetigung(e), { an: e.daten.email, von: VON_KUNDE, antwortAn: bueroAdresse(), schluessel: `${e.nr}-kunde` });
}

/** Verschickt nur an das Büro, ohne Umweg über die Platte. Nur wenn das Speichern scheitert. Wirft, wenn das Büro die Nachricht nicht bekommt. */
export async function verschickeDirekt(e: Eintrag, inhalte: readonly Uint8Array[]): Promise<void> {
  // Keine Bestätigung an den Kunden: Ohne Ablage lässt sich nicht zählen, und das ließe sich missbrauchen.
  await anBuero(e, inhalte);
}

/** Verschickt eine gespeicherte Anfrage aus „versand“ und legt sie danach passend ab. */
export async function verschickeGespeicherte(nr: string): Promise<void> {
  const e = await lies("versand", nr);
  if (!e) {
    if (await verschiebe(nr, "versand", "defekt")) console.error(`[anfrage] ${nr}: Datei nicht lesbar. Sie liegt jetzt im Ordner „defekt“.`);
    return;
  }

  if (!e.imBuero) {
    try {
      await anBuero(e);
    } catch (fehler) {
      await verschiebe(nr, "versand", "offen");
      protokoll(nr, `gespeichert, Versand wird wiederholt (${grund(fehler)})`);
      return;
    }
    e.imBuero = true;
    await schreibe("versand", e).catch(() => undefined);
    protokoll(nr, "verschickt");
  }

  try {
    await anKunde(e);
  } catch (fehler) {
    protokoll(nr, `Bestätigung nicht verschickt (${grund(fehler)})`);
    // Einen Tag lang nachholen. Später hilft sie niemandem mehr.
    const nachholen = !abgelehnt(fehler) && Date.now() - Date.parse(e.eingang) < TAG_MS;
    if (nachholen && (await verschiebe(nr, "versand", "offen"))) return;
  }
  await verschiebe(nr, "versand", "gesendet");
}

export async function verschickeQuelle(e: Eintrag): Promise<void> {
  if (!eingerichtet()) return;
  await sende(mailQuelle(e), { an: bueroAdresse(), von: VON_BUERO, schluessel: `${e.nr}-quelle` });
}

/**
 * Kommen Anfragen gerade im Büro an? `null` heißt ja, sonst steht da der Grund.
 * Für app/api/lead/status, also für die Prüfung nach dem Deploy und für einen Überwachungsdienst.
 */
export async function versandProblem(): Promise<string | null> {
  if (!eingerichtet()) return "E-Mail ist nicht eingerichtet. Es fehlt RESEND_API_KEY oder LEAD_EMAIL_RECIPIENT.";
  try {
    await bereiteAblageVor();
  } catch {
    return "Der Ordner für Anfragen ist nicht beschreibbar.";
  }
  if ((await ungelesenSeit(ALARM_MS)).length) return "Eine Anfrage wartet seit mehr als 30 Minuten auf den Versand.";
  if ((await defekte()).length) return "Eine Anfrage ist nicht lesbar. Sie liegt im Ordner „defekt“.";
  return null;
}

async function runde() {
  try {
    for (const nr of await offeneNummern()) {
      if (await verschiebe(nr, "offen", "versand")) await verschickeGespeicherte(nr);
    }
    for (const nr of await raeumeAuf()) {
      console.error(`[anfrage] ${nr}: nach ${AUFBEWAHRUNG_TAGE} Tagen gelöscht. Sie ist nie im Büro angekommen.`);
    }
  } catch (fehler) {
    console.error("[anfrage] Wiederholung fehlgeschlagen:", grund(fehler));
  }
}

/** Läuft im Server mit: holt fehlgeschlagene E-Mails nach, löscht alte Anfragen und meldet Fehler in der Einrichtung. */
export async function starteWiederholung(): Promise<void> {
  setTimeout(runde, 20_000).unref();
  setInterval(runde, WIEDERHOLEN_MS).unref();
  const problem = await versandProblem();
  if (problem) console.error(`[anfrage] ACHTUNG: ${problem}`);
}
