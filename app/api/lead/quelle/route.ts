import { after } from "next/server";
import { zuViele } from "@/lib/anfrage/bremse";
import { QUELLEN } from "@/lib/anfrage/felder";
import { vonEigenerSeite, weiter } from "@/lib/anfrage/http";
import { ergaenzeQuelle, istNummer } from "@/lib/anfrage/speicher";
import { verschickeQuelle } from "@/lib/anfrage/versand";

export const runtime = "nodejs";

/** Freiwillige Frage auf der Dankeseite: Wie sind Sie auf uns gekommen? */
export async function POST(request: Request) {
  if (!vonEigenerSeite(request) || zuViele(request)) return weiter("/kontakt");
  const fd = await request.formData().catch(() => new FormData());
  const nr = String(fd.get("nr") ?? "");
  const quelle = String(fd.get("quelle") ?? "");
  if (!istNummer(nr)) return weiter("/kontakt");
  if (QUELLEN.some((q) => q.value === quelle)) {
    const eintrag = await ergaenzeQuelle(nr, quelle).catch(() => null);
    if (eintrag) after(() => verschickeQuelle(eintrag).catch(() => undefined));
  }
  const art = fd.get("art") === "rueckruf" ? "&art=rueckruf" : "";
  // Die Hinweise auf die Bestätigung per E-Mail und auf die Dateien sollen nach der Antwort stehen bleiben.
  const mail = fd.get("mail") === "ja" ? "&mail=ja" : "";
  const dateien = /^[1-9]$/.test(String(fd.get("dateien"))) ? `&dateien=${fd.get("dateien")}` : "";
  // Der Anker bringt die Antwort ins Bild. Sie steht weit unten auf der Seite.
  return weiter(`/kontakt/danke?nr=${nr}${art}${mail}${dateien}&antwort=ja#quelle`);
}
