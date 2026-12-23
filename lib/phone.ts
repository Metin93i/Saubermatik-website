import { SITE_PHONE, SITE_WHATSAPP } from "@/lib/config/site";

/** Nur Ziffern, immer mit 49 vorne. */
function digits(raw: string): string {
  const d = raw.replace(/\D/g, "").replace(/^00/, "");
  return d.startsWith("49") ? d : `49${d.replace(/^0/, "")}`;
}

/** Einheitliche Schreibweise. Mobilnummern: +49 151 29860059. */
export function formatPhone(raw: string): string {
  const d = digits(raw).slice(2);
  if (/^1[567]\d/.test(d)) return `+49 ${d.slice(0, 3)} ${d.slice(3)}`;
  return `+49 ${d}`;
}

/** Nummer für Kopf, Fuß, Knöpfe und strukturierte Daten. Überall dieselbe. */
export function getBusinessPhone(): { display: string; telHref: string; e164: string } {
  const raw = process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim() || SITE_PHONE;
  const e164 = `+${digits(raw)}`;
  return { display: formatPhone(raw), telHref: `tel:${e164}`, e164 };
}

/** WhatsApp-Link. Mit Text öffnet sich der Chat mit einer vorbereiteten Nachricht. */
export function whatsappHref(text?: string): string {
  const base = `https://wa.me/${SITE_WHATSAPP}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
