import {
  FLAECHEN,
  HOEHEN,
  INTERVALLE,
  KANAELE,
  LEISTUNGEN,
  OBJEKTARTEN,
  QUELLEN,
  STARTS,
  ZEITEN,
  labelOf,
} from "@/lib/anfrage/felder";
import type { AnfrageDaten } from "@/lib/anfrage/pruefen";
import type { Eintrag } from "@/lib/anfrage/speicher";
import { SITE_HOURS, SITE_LEGAL_NAME, SITE_OFFICE, SITE_OWNER } from "@/lib/config/site";
import { getBusinessPhone } from "@/lib/phone";

/** Betreff, HTML und Text einer E-Mail. */
export type Mail = { subject: string; html: string; text: string };

type Zeile = [string, string];

export function escapeHtml(s: string): string {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

const leistungen = (d: AnfrageDaten) => d.leistungen.map((l) => labelOf(LEISTUNGEN, l)).join(", ");

/** Alle Angaben zum Umfang, die ausgefüllt sind. */
function umfang(d: AnfrageDaten): Zeile[] {
  const zeilen: Zeile[] = [
    ["Leistung", leistungen(d)],
    ["Gebäude", labelOf(OBJEKTARTEN, d.objektart)],
    ["Ort", d.ort],
    ["Fläche", labelOf(FLAECHEN, d.flaeche)],
    ["Etagen", d.etagen],
    ["Wohnungen", d.wohnungen],
    ["Anzahl", d.anzahl],
    ["Höhe", labelOf(HOEHEN, d.hoehe)],
    ["Wie oft", labelOf(INTERVALLE, d.intervall)],
    ["Ab wann", labelOf(STARTS, d.start)],
  ];
  return zeilen.filter(([, v]) => v);
}

function tabelle(zeilen: Zeile[]): string {
  const td = "padding:8px 0;border-bottom:1px solid #d2d8d5;vertical-align:top;";
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:0 0 20px">${zeilen
    .map(([k, v]) => `<tr><td style="${td}width:130px;color:#4d5552">${escapeHtml(k)}</td><td style="${td}font-weight:600">${escapeHtml(v)}</td></tr>`)
    .join("")}</table>`;
}

const textTabelle = (zeilen: Zeile[]) => zeilen.map(([k, v]) => `${k}: ${v}`).join("\n");

function knopf(href: string, label: string, haupt = false): string {
  const stil = haupt ? "background:#f47920;color:#0e0f10;border:1px solid #f47920" : "background:#fff;color:#0e0f10;border:1px solid #0e0f10";
  return `<a href="${escapeHtml(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 18px;border-radius:7px;font-weight:700;text-decoration:none;${stil}">${escapeHtml(label)}</a>`;
}

function rahmen(titel: string, inhalt: string): string {
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(titel)}</title></head><body style="margin:0;padding:24px 12px;background:#f3f5f4;color:#0e0f10;font:16px/1.5 Arial,Helvetica,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#fff;text-align:left"><tr><td style="padding:28px 28px 24px"><h1 style="margin:0 0 18px;font-size:22px;line-height:1.25">${escapeHtml(titel)}</h1>${inhalt}</td></tr></table></td></tr></table></body></html>`;
}

const absatz = (s: string) => `<p style="margin:0 0 16px">${escapeHtml(s).replaceAll("\n", "<br>")}</p>`;
const zwischen = (s: string) => `<h2 style="margin:24px 0 8px;font-size:17px">${escapeHtml(s)}</h2>`;

const telHref = (nummer: string) => `tel:${nummer.replace(/[^\d+]/g, "")}`;

function waHref(nummer: string): string {
  let d = nummer.replace(/\D/g, "").replace(/^00/, "");
  if (d.startsWith("0")) d = `49${d.slice(1)}`;
  return `https://wa.me/${d}`;
}

const hinweisZeile = (e: Eintrag) => (e.hinweise.length ? `Achtung, vielleicht Werbung: ${e.hinweise.join(", ")}.` : "");

/** Nachricht an das Büro. Das Wichtigste steht im Betreff. */
export function mailAnBuero(e: Eintrag): Mail {
  const vorn = e.hinweise.length ? "Prüfen: " : "";
  const eingang = new Intl.DateTimeFormat("de-DE", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Berlin" }).format(new Date(e.eingang));
  let subject: string;
  let titel: string;
  let zeilen: Zeile[];
  let kontakt: Zeile[];
  let nachricht: string;
  const knoepfe: string[] = [];

  if (e.art === "anfrage") {
    const d = e.daten;
    subject = `${vorn}Anfrage ${e.nr}: ${leistungen(d)}, ${d.ort}, ${labelOf(OBJEKTARTEN, d.objektart)}`;
    titel = `Anfrage aus ${d.ort}`;
    zeilen = umfang(d);
    kontakt = [
      ["Name", d.name],
      ["Firma", d.firma],
      ["Antwort per", labelOf(KANAELE, d.kanal) + (d.zeit ? `, am besten ${labelOf(ZEITEN, d.zeit)}` : "")],
      ["Telefon", d.telefon],
      ["E-Mail", d.email],
    ];
    nachricht = d.nachricht;
    if (d.telefon) knoepfe.push(knopf(telHref(d.telefon), "Anrufen", d.kanal === "telefon"));
    if (d.telefon) knoepfe.push(knopf(waHref(d.telefon), "WhatsApp", d.kanal === "whatsapp"));
    if (d.email) knoepfe.push(knopf(`mailto:${d.email}?subject=${encodeURIComponent(`Ihre Anfrage ${e.nr}`)}`, "Antworten", d.kanal === "email"));
  } else if (e.art === "rueckruf") {
    const d = e.daten;
    subject = `${vorn}Rückruf ${e.nr}: ${d.name}, ${d.telefon}${d.zeit ? `, ${labelOf(ZEITEN, d.zeit)}` : ""}`;
    titel = `Bitte zurückrufen: ${d.name}`;
    zeilen = [];
    kontakt = [
      ["Name", d.name],
      ["Telefon", d.telefon],
      ["Am besten", labelOf(ZEITEN, d.zeit)],
      ["Thema", d.thema],
    ];
    nachricht = "";
    knoepfe.push(knopf(telHref(d.telefon), "Anrufen", true));
  } else {
    const d = e.daten;
    subject = `${vorn}Bewerbung ${e.nr}: ${d.name}`;
    titel = `Bewerbung von ${d.name}`;
    zeilen = [];
    kontakt = [
      ["Name", d.name],
      ["Telefon", d.telefon],
      ["E-Mail", d.email],
    ];
    nachricht = d.text;
    knoepfe.push(knopf(telHref(d.telefon), "Anrufen", true));
    if (d.email) knoepfe.push(knopf(`mailto:${d.email}?subject=${encodeURIComponent(`Ihre Bewerbung ${e.nr}`)}`, "Antworten"));
  }

  kontakt = kontakt.filter(([, v]) => v);
  const fuss: Zeile[] = [
    ["Nummer", e.nr],
    ["Eingang", eingang],
    ...(e.anhaenge.length ? [["Anhänge", e.anhaenge.map((a) => a.name).join(", ")] as Zeile] : []),
  ];
  const warnung = hinweisZeile(e);
  return {
    subject: subject.slice(0, 200),
    html: rahmen(
      titel,
      [
        warnung ? `<p style="margin:0 0 16px;padding:10px 12px;background:#fdebdd">${escapeHtml(warnung)}</p>` : "",
        zeilen.length ? tabelle(zeilen) : "",
        nachricht ? zwischen(e.art === "bewerbung" ? "Über sich" : "Nachricht") + absatz(nachricht) : "",
        zeilen.length ? zwischen("Kontakt") : "",
        tabelle(kontakt),
        `<p style="margin:0 0 20px">${knoepfe.join("")}</p>`,
        tabelle(fuss),
      ].join(""),
    ),
    text: [titel, warnung, textTabelle(zeilen), nachricht, textTabelle(kontakt), textTabelle(fuss)].filter(Boolean).join("\n\n"),
  };
}

/** Kurzer Nachtrag an das Büro: Wie jemand auf uns gekommen ist. */
export function mailQuelle(e: Eintrag): Mail {
  const antwort = labelOf(QUELLEN, e.quelle);
  const satz = `Zu ${e.nr} hat ${e.daten.name} angegeben, wie der Kontakt zustande kam: ${antwort}.`;
  return { subject: `${e.nr} kam über: ${antwort}`, html: rahmen("So kam die Anfrage zu uns", absatz(satz)), text: satz };
}

/**
 * Bestätigung an den Kunden. Nur ausgewählte Angaben, nie der freie Text.
 * Keine Werbung, sonst wäre eine Einwilligung nötig.
 */
export function mailBestaetigung(e: Extract<Eintrag, { art: "anfrage" }>): Mail {
  const phone = getBusinessPhone();
  const subject = `Ihre Anfrage bei Saubermatik ist angekommen (${e.nr})`;
  const zeilen = umfang(e.daten);
  const schritte = [
    "Wir melden uns in der Regel innerhalb eines Werktags.",
    "Wir vereinbaren einen Termin für die kostenlose Besichtigung.",
    "Sie bekommen ein schriftliches, unverbindliches Angebot.",
  ];
  const fotos = "Fotos oder Unterlagen können Sie einfach als Antwort auf diese E-Mail senden.";
  const anruf = `Sie erreichen uns ${SITE_HOURS.text} unter ${phone.display}.`;
  const firma = `${SITE_LEGAL_NAME}, Inhaber ${SITE_OWNER}\n${SITE_OFFICE.streetAddress}, ${SITE_OFFICE.postalCode} ${SITE_OFFICE.locality}`;
  const grund =
    "Diese E-Mail wurde automatisch verschickt, weil über das Formular auf saubermatik-reinigung.de eine Anfrage mit dieser Adresse gestellt wurde. Waren Sie das nicht? Dann ignorieren Sie die Nachricht bitte.";
  const anrede = `Guten Tag ${e.daten.name},`;
  const dank = "vielen Dank für Ihre Anfrage. Sie ist bei uns angekommen.";
  return {
    subject,
    html: rahmen(
      "Ihre Anfrage ist angekommen",
      [
        absatz(`${anrede}\n\n${dank}`),
        tabelle([...zeilen, ["Ihre Nummer", e.nr]]),
        zwischen("So geht es weiter"),
        `<ol style="margin:0 0 16px;padding-left:22px">${schritte.map((s) => `<li style="margin:0 0 6px">${escapeHtml(s)}</li>`).join("")}</ol>`,
        absatz(`${fotos}\n${anruf}`),
        absatz(`Freundliche Grüße\n${firma}`),
        `<p style="margin:24px 0 0;color:#4d5552;font-size:13px">${escapeHtml(grund)}</p>`,
      ].join(""),
    ),
    text: [
      anrede,
      dank,
      textTabelle([...zeilen, ["Ihre Nummer", e.nr]]),
      `So geht es weiter:\n${schritte.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
      `${fotos}\n${anruf}`,
      `Freundliche Grüße\n${firma}`,
      grund,
    ].join("\n\n"),
  };
}
