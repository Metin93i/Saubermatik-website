import { after } from "next/server";
import { zuViele } from "@/lib/anfrage/bremse";
import { MAX_BYTES, MAX_DATEIEN } from "@/lib/anfrage/felder";
import { fehlerSeite, vonEigenerSeite, weiter, willJson } from "@/lib/anfrage/http";
import { pruefeAnfrage, pruefeBewerbung, pruefeRueckruf, spamHinweise, type Fehler } from "@/lib/anfrage/pruefen";
import { neueNummer, speichere, type Anhang, type Eintrag } from "@/lib/anfrage/speicher";
import { verschicke, verschickeGespeicherte } from "@/lib/anfrage/versand";

export const runtime = "nodejs";

const NICHT_GESENDET = "Ihre Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es noch einmal oder rufen Sie uns an.";

/** Erkennt Fotos und PDF am Inhalt. Name und Angabe des Browsers zählen nicht. */
function dateiTyp(b: Uint8Array): { typ: string; endung: string } | null {
  const kopf = String.fromCharCode(...b.subarray(0, 12));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { typ: "image/jpeg", endung: "jpg" };
  if (kopf.startsWith("\x89PNG")) return { typ: "image/png", endung: "png" };
  if (kopf.startsWith("RIFF") && kopf.slice(8, 12) === "WEBP") return { typ: "image/webp", endung: "webp" };
  if (kopf.startsWith("%PDF-")) return { typ: "application/pdf", endung: "pdf" };
  return null;
}

async function liesDateien(fd: FormData): Promise<{ anhaenge: Anhang[]; inhalte: Uint8Array[]; fehler?: string }> {
  const dateien = fd.getAll("dateien").filter((d): d is File => typeof d !== "string" && d.size > 0);
  const anhaenge: Anhang[] = [];
  const inhalte: Uint8Array[] = [];
  if (dateien.length > MAX_DATEIEN) return { anhaenge, inhalte, fehler: `Bitte senden Sie höchstens ${MAX_DATEIEN} Dateien.` };
  for (const [i, d] of dateien.entries()) {
    const inhalt = new Uint8Array(await d.arrayBuffer());
    const art = dateiTyp(inhalt);
    if (!art) return { anhaenge, inhalte, fehler: "Bitte senden Sie nur Fotos (JPG, PNG, WebP) oder PDF." };
    const name = d.name.replace(/\.[^.]*$/, "").replace(/[^\p{L}\p{N} _-]+/gu, "_").slice(0, 60) || `Datei ${i + 1}`;
    anhaenge.push({ datei: `${i + 1}.${art.endung}`, name: `${name}.${art.endung}`, typ: art.typ, bytes: inhalt.length });
    inhalte.push(inhalt);
  }
  return { anhaenge, inhalte };
}

/** Nimmt Anfrage, Rückrufbitte und Bewerbung an. Erst speichern, dann verschicken. */
export async function POST(request: Request) {
  const json = willJson(request);
  const ablehnen = (status: number, meldung: string, fehler: Fehler = {}) =>
    json
      ? Response.json({ ok: false, meldung, fehler }, { status })
      : fehlerSeite(Object.keys(fehler).length ? Object.values(fehler) : [meldung], status);

  if (!vonEigenerSeite(request)) return ablehnen(403, "Bitte nutzen Sie das Formular auf unserer Website.");
  if (zuViele(request)) return ablehnen(429, "Das waren viele Versuche in kurzer Zeit. Bitte warten Sie ein paar Minuten oder rufen Sie uns an.");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES + 100_000) {
    return ablehnen(413, "Die Dateien sind zusammen zu groß.", { dateien: "Die Dateien sind zusammen zu groß. Bitte senden Sie weniger Fotos." });
  }

  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return ablehnen(400, NICHT_GESENDET);
  }

  const kopf = { nr: neueNummer(), eingang: new Date().toISOString(), hinweise: spamHinweise(fd) };
  let eintrag: Eintrag;
  let fehler: Fehler;
  let inhalte: Uint8Array[] = [];
  switch (fd.get("art")) {
    case "rueckruf": {
      const r = pruefeRueckruf(fd);
      fehler = r.fehler;
      eintrag = { ...kopf, art: "rueckruf", daten: r.daten, anhaenge: [] };
      break;
    }
    case "bewerbung": {
      const r = pruefeBewerbung(fd);
      fehler = r.fehler;
      eintrag = { ...kopf, art: "bewerbung", daten: r.daten, anhaenge: [] };
      break;
    }
    default: {
      const r = pruefeAnfrage(fd);
      const d = await liesDateien(fd);
      fehler = d.fehler ? { ...r.fehler, dateien: d.fehler } : r.fehler;
      inhalte = d.inhalte;
      eintrag = { ...kopf, art: "anfrage", daten: r.daten, anhaenge: d.anhaenge };
    }
  }
  if (Object.keys(fehler).length) return ablehnen(422, "Bitte prüfen Sie Ihre Angaben.", fehler);

  const { nr, art } = eintrag;
  try {
    await speichere(eintrag, inhalte);
    after(() => verschickeGespeicherte(nr));
  } catch (grund) {
    // Speichern ging nicht. Dann zählt nur, ob die E-Mail ankommt.
    console.error(`[anfrage] ${nr}: Speichern fehlgeschlagen (${(grund as NodeJS.ErrnoException).code ?? "unbekannt"})`);
    try {
      await verschicke(eintrag, inhalte);
    } catch {
      return ablehnen(503, NICHT_GESENDET);
    }
  }

  const ziel = `/kontakt/danke?nr=${nr}${art === "anfrage" ? "" : `&art=${art}`}`;
  return json ? Response.json({ ok: true, nr, ziel }) : weiter(ziel);
}
