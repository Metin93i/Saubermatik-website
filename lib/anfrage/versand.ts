import { Resend } from "resend";
import { mailAnBuero, mailBestaetigung, mailQuelle, type Mail } from "@/lib/anfrage/mails";
import {
  bestaetigungenHeute,
  lies,
  liesAnhang,
  offeneNummern,
  raeumeAuf,
  verschiebe,
  type Eintrag,
} from "@/lib/anfrage/speicher";

/** Absender: bei Resend bestätigte Domain. */
const VON_BUERO = "Saubermatik Anfragen <anfragen@mail.saubermatik-reinigung.de>";
const VON_KUNDE = "Saubermatik Gebäudereinigung <anfragen@mail.saubermatik-reinigung.de>";

const MAX_BESTAETIGUNGEN_PRO_TAG = 3;
const WIEDERHOLEN_MS = 10 * 60_000;

function env(...namen: string[]): string {
  for (const n of namen) {
    const v = process.env[n]?.trim();
    if (v) return v;
  }
  return "";
}

const bueroAdresse = () => env("LEAD_EMAIL_RECIPIENT", "LEAD_NOTIFICATION_EMAIL");

/** Im Protokoll stehen nur Nummer und Zustand, nie Namen oder Adressen. */
function protokoll(nr: string, meldung: string) {
  console.log(`[anfrage] ${nr}: ${meldung}`);
}

type Optionen = { an: string; von: string; antwortAn?: string; schluessel: string; anhaenge?: { filename: string; content: Buffer }[] };

async function sende(mail: Mail, o: Optionen): Promise<void> {
  const resend = new Resend(env("RESEND_API_KEY"));
  const { error } = await resend.emails.send(
    { from: o.von, to: [o.an], subject: mail.subject, html: mail.html, text: mail.text, replyTo: o.antwortAn || undefined, attachments: o.anhaenge },
    // Gleicher Schlüssel heißt: Bei einer Wiederholung kommt die E-Mail nicht doppelt an.
    { idempotencyKey: o.schluessel },
  );
  if (error) throw new Error(error.name);
}

/** Verschickt die Nachricht an das Büro und die Bestätigung an den Kunden. Wirft bei Fehlern. */
export async function verschicke(e: Eintrag, inhalte?: readonly Uint8Array[]): Promise<void> {
  const buero = bueroAdresse();
  const an = e.art === "bewerbung" ? env("CAREER_EMAIL_RECIPIENT") || buero : buero;
  if (!env("RESEND_API_KEY") || !an) throw new Error("E-Mail ist nicht eingerichtet");

  const anhaenge = await Promise.all(
    e.anhaenge.map(async (a, i) => ({ filename: a.name, content: inhalte ? Buffer.from(inhalte[i]) : await liesAnhang(e.nr, a.datei) })),
  );
  const kunde = "email" in e.daten ? e.daten.email : "";
  await sende(mailAnBuero(e), { an, von: VON_BUERO, antwortAn: kunde, schluessel: `${e.nr}-buero`, anhaenge });

  // Keine Bestätigung bei Verdacht auf Missbrauch. Scheitert sie, zählt die Anfrage trotzdem als verschickt.
  if (e.art !== "anfrage" || !kunde || e.hinweise.length) return;
  try {
    if ((await bestaetigungenHeute(kunde, e.nr)) >= MAX_BESTAETIGUNGEN_PRO_TAG) return;
    await sende(mailBestaetigung(e), { an: kunde, von: VON_KUNDE, antwortAn: buero, schluessel: `${e.nr}-kunde` });
  } catch (fehler) {
    protokoll(e.nr, `Bestätigung nicht verschickt (${fehler instanceof Error ? fehler.message : "unbekannt"})`);
  }
}

/** Verschickt eine gespeicherte Anfrage aus „versand“ und legt sie danach passend ab. */
export async function verschickeGespeicherte(nr: string): Promise<void> {
  const eintrag = await lies("versand", nr);
  if (!eintrag) return;
  try {
    await verschicke(eintrag);
    await verschiebe(nr, "versand", "gesendet");
    protokoll(nr, "verschickt");
  } catch (fehler) {
    await verschiebe(nr, "versand", "offen");
    protokoll(nr, `gespeichert, Versand wird wiederholt (${fehler instanceof Error ? fehler.message : "unbekannt"})`);
  }
}

export async function verschickeQuelle(e: Eintrag): Promise<void> {
  const an = bueroAdresse();
  if (!env("RESEND_API_KEY") || !an) return;
  await sende(mailQuelle(e), { an, von: VON_BUERO, schluessel: `${e.nr}-quelle` });
}

async function runde() {
  try {
    for (const nr of await offeneNummern()) {
      if (await verschiebe(nr, "offen", "versand")) await verschickeGespeicherte(nr);
    }
    await raeumeAuf();
  } catch (fehler) {
    console.error("[anfrage] Wiederholung fehlgeschlagen:", fehler instanceof Error ? fehler.message : "unbekannt");
  }
}

/** Läuft im Server mit: holt fehlgeschlagene E-Mails nach und löscht alte Anfragen. */
export function starteWiederholung() {
  setTimeout(runde, 20_000).unref();
  setInterval(runde, WIEDERHOLEN_MS).unref();
}
