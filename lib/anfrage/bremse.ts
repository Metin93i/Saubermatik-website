/**
 * Bremse gegen Massenversand. Zählt je IP-Adresse, nur im Arbeitsspeicher und nur für kurze Zeit.
 * Steht so auch in der Datenschutzerklärung.
 */
const ZEITRAUM_MS = 10 * 60_000;
const HOECHSTENS = 8;

const versuche = new Map<string, number[]>();

/** So viel darf ein Anschluss an einem Tag hochladen. So kann einer allein den Speicher für Fotos nicht füllen. */
const BYTES_PRO_TAG = 40 * 1024 * 1024;
const TAG_MS = 24 * 60 * 60_000;
const mengen = new Map<string, { seit: number; bytes: number }>();

function vergissAlteMengen(jetzt: number) {
  for (const [ip, menge] of mengen) {
    if (menge.seit <= jetzt - TAG_MS) mengen.delete(ip);
  }
}

export function zuVielHochgeladen(request: Request, bytes: number, jetzt = Date.now()): boolean {
  vergissAlteMengen(jetzt);
  const ip = adresse(request);
  if (!ip) return false;
  const menge = mengen.get(ip) ?? { seit: jetzt, bytes: 0 };
  if (menge.bytes + bytes > BYTES_PRO_TAG) return true;
  mengen.set(ip, { seit: menge.seit, bytes: menge.bytes + bytes });
  // Auch ohne weiteren Upload ist die Adresse nach einem Tag weg.
  setTimeout(() => vergissAlteMengen(Date.now()), menge.seit + TAG_MS - jetzt + 1000).unref();
  return false;
}

/**
 * Ein Anschluss hat bei IPv6 Milliarden Adressen, aber immer dieselben ersten vier Blöcke. Nur die zählen.
 * So lässt sich die Bremse nicht durch ständig neue Adressen umgehen.
 */
function anschluss(ip: string): string {
  if (!ip.includes(":") || ip.includes(".")) return ip;
  const [vorn, hinten] = ip.split("::");
  const bloecke = vorn.split(":").filter(Boolean);
  const rest = hinten?.split(":").filter(Boolean) ?? [];
  while (bloecke.length + rest.length < 8) bloecke.push("0");
  return [...bloecke, ...rest].slice(0, 4).join(":");
}

/** nginx hängt die echte Adresse hinten an. Weiter vorn kann alles Mögliche stehen. */
function adresse(request: Request): string {
  return anschluss(request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || request.headers.get("x-real-ip") || "");
}

function vergissAlte(jetzt: number) {
  for (const [ip, zeiten] of versuche) {
    if (zeiten[zeiten.length - 1] <= jetzt - ZEITRAUM_MS) versuche.delete(ip);
  }
}

export function zuViele(request: Request, jetzt = Date.now()): boolean {
  vergissAlte(jetzt);
  const ip = adresse(request);
  if (!ip) return false;
  const zeiten = (versuche.get(ip) ?? []).filter((t) => t > jetzt - ZEITRAUM_MS);
  if (zeiten.length >= HOECHSTENS) return true;
  versuche.set(ip, [...zeiten, jetzt]);
  // Auch wenn danach niemand mehr etwas absendet, ist die Adresse nach zehn Minuten weg.
  setTimeout(() => vergissAlte(Date.now()), ZEITRAUM_MS + 1000).unref();
  return false;
}
