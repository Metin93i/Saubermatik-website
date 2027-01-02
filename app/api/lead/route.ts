import { after } from "next/server";
import { zuViele, zuVielHochgeladen } from "@/lib/anfrage/bremse";
import { dateiart } from "@/lib/anfrage/dateien";
import { MAX_BYTES, MAX_DATEIEN } from "@/lib/anfrage/felder";
import { fehlerSeite, vonEigenerSeite, weiter, willJson } from "@/lib/anfrage/http";
import { pruefeAnfrage, pruefeBewerbung, pruefeRueckruf, seiteAus, spamHinweise, type Fehler } from "@/lib/anfrage/pruefen";
import { anhaengeBytes, neueNummer, speichere, type Anhang, type Eintrag } from "@/lib/anfrage/speicher";
import { bekommtBestaetigung, verschickeDirekt, verschickeGespeicherte } from "@/lib/anfrage/versand";

export const runtime = "nodejs";

/** So viel Platz dürfen alle Anhänge zusammen belegen. Schützt die Platte des Servers. */
const MAX_ANHAENGE_GESAMT = 2 * 1024 ** 3;
const NICHT_GESENDET = "Ihre Nachricht konnte gerade nicht gesendet werden. Bitte versuchen Sie es noch einmal.";

async function liesDateien(fd: FormData): Promise<{ anhaenge: Anhang[]; inhalte: Uint8Array[]; fehler?: string }> {
  const dateien = fd.getAll("dateien").filter((d): d is File => typeof d !== "string" && d.size > 0);
  const anhaenge: Anhang[] = [];
  const inhalte: Uint8Array[] = [];
  if (dateien.length > MAX_DATEIEN) return { anhaenge, inhalte, fehler: `Bitte senden Sie höchstens ${MAX_DATEIEN} Dateien.` };
  for (const [i, d] of dateien.entries()) {
    const inhalt = new Uint8Array(await d.arrayBuffer());
    const art = dateiart(inhalt);
    if (!art) return { anhaenge, inhalte, fehler: `„${d.name.slice(0, 60)}“ können wir nicht lesen. Bitte senden Sie Fotos (JPG, PNG, WebP) oder PDF.` };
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
  if (zuViele(request)) return ablehnen(429, "Das waren viele Versuche in kurzer Zeit. Bitte warten Sie ein paar Minuten.");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES + 100_000) {
    return ablehnen(413, "Die Dateien sind zusammen zu groß.", { dateien: "Die Dateien sind zusammen zu groß. Bitte senden Sie weniger Fotos." });
  }

  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return ablehnen(400, NICHT_GESENDET);
  }

  const kopf = { nr: neueNummer(), eingang: new Date().toISOString(), hinweise: spamHinweise(fd), seite: seiteAus(fd) };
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
      // Die Größe nach dem Einlesen noch einmal prüfen. Die Angabe vorab kann fehlen.
      const zuGross = d.inhalte.reduce((summe, i) => summe + i.length, 0) > MAX_BYTES;
      const dateiFehler = d.fehler ?? (zuGross ? "Die Dateien sind zusammen zu groß. Bitte senden Sie weniger Fotos." : undefined);
      fehler = dateiFehler ? { ...r.fehler, dateien: dateiFehler } : r.fehler;
      inhalte = d.inhalte;
      eintrag = { ...kopf, art: "anfrage", daten: r.daten, anhaenge: d.anhaenge };
    }
  }
  if (Object.keys(fehler).length) return ablehnen(422, "Bitte prüfen Sie Ihre Angaben.", fehler);

  const { nr, art, anhaenge } = eintrag;
  const bytes = inhalte.reduce((summe, i) => summe + i.length, 0);
  if (anhaenge.length && (zuVielHochgeladen(request, bytes) || (await anhaengeBytes()) > MAX_ANHAENGE_GESAMT)) {
    return ablehnen(503, "Fotos können wir gerade nicht annehmen. Bitte senden Sie die Anfrage ohne Fotos.", {
      dateien: "Fotos können wir gerade nicht annehmen. Bitte senden Sie die Anfrage ohne Fotos.",
    });
  }
  let gespeichert = true;
  try {
    await speichere(eintrag, inhalte);
    after(() => verschickeGespeicherte(nr));
  } catch (grund) {
    gespeichert = false;
    // Speichern ging nicht. Dann zählt nur, ob die E-Mail ankommt.
    console.error(`[anfrage] ${nr}: Speichern fehlgeschlagen (${(grund as NodeJS.ErrnoException).code ?? "unbekannt"})`);
    try {
      await verschickeDirekt(eintrag, inhalte);
    } catch {
      return ablehnen(503, NICHT_GESENDET);
    }
  }

  const ziel = [
    `/kontakt/danke?nr=${nr}`,
    art === "anfrage" ? "" : `&art=${art}`,
    gespeichert && bekommtBestaetigung(eintrag) ? "&mail=ja" : "",
    anhaenge.length ? `&dateien=${anhaenge.length}` : "",
  ].join("");
  return json ? Response.json({ ok: true, nr, ziel }) : weiter(ziel);
}
