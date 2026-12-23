import { escapeHtml } from "@/lib/anfrage/mails";
import { getBusinessPhone } from "@/lib/phone";

/** Kommt das Formular von unserer eigenen Seite? */
export function vonEigenerSeite(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin" || site === "none";
  const origin = request.headers.get("origin");
  if (!origin || origin === "null") return !origin;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

/** Mit JavaScript antwortet der Server mit JSON, sonst mit einer Weiterleitung oder einer einfachen Seite. */
export const willJson = (request: Request) => (request.headers.get("accept") ?? "").includes("application/json");

export function weiter(ziel: string): Response {
  return new Response(null, { status: 303, headers: { Location: ziel } });
}

/** Fehlerseite für Browser ohne JavaScript. 422 heißt: Eine Angabe stimmt nicht. Alles andere liegt nicht am Besucher. */
export function fehlerSeite(meldungen: readonly string[], status: number): Response {
  const titel = status === 422 ? "Bitte prüfen Sie Ihre Angaben" : "Das hat gerade nicht geklappt";
  const phone = getBusinessPhone();
  const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${titel} | Saubermatik</title></head><body style="margin:0;padding:2rem 1.25rem;background:#f3f5f4;color:#0e0f10;font:18px/1.5 Arial,sans-serif"><main style="max-width:36rem;margin:0 auto"><h1 style="line-height:1.15">${titel}</h1><ul>${meldungen
    .map((m) => `<li>${escapeHtml(m)}</li>`)
    .join("")}</ul><p>Gehen Sie im Browser einen Schritt zurück. Ihre Eingaben sind noch da.</p><p>Oder rufen Sie uns an: <a href="${phone.telHref}" style="color:inherit">${phone.display}</a></p></main></body></html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8" } });
}
