/**
 * Bremse gegen Massenversand. Zählt je IP-Adresse, nur im Arbeitsspeicher und nur für kurze Zeit.
 * Steht so auch in der Datenschutzerklärung.
 */
const ZEITRAUM_MS = 10 * 60_000;
const HOECHSTENS = 8;

const versuche = new Map<string, number[]>();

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

export function zuViele(request: Request, jetzt = Date.now()): boolean {
  for (const [ip, zeiten] of versuche) {
    if (zeiten[zeiten.length - 1] < jetzt - ZEITRAUM_MS) versuche.delete(ip);
  }
  const ip = adresse(request);
  if (!ip) return false;
  const zeiten = (versuche.get(ip) ?? []).filter((t) => t > jetzt - ZEITRAUM_MS);
  if (zeiten.length >= HOECHSTENS) return true;
  versuche.set(ip, [...zeiten, jetzt]);
  return false;
}
