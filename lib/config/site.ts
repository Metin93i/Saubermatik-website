/** Zentrale Firmen-Stammdaten (Adresse, Region, Kontakt) — UI + Doku synchron. */
export const SITE_OFFICE = {
  streetAddress: "Schelmenwasenstraße 11",
  locality: "Meßstetten",
  postalCode: "72469",
  region: "Baden-Württemberg",
  country: "Deutschland",
} as const;

/** Rechtlicher Name. Steht in Impressum, Datenschutz und strukturierten Daten. */
export const SITE_NAME = "Saubermatik Reinigungsservice";
export const SITE_LEGAL_NAME = "Saubermatik Reinigungsservice";
/** Nur für Impressum, Datenschutz und die Unterschrift in E-Mails. */
export const SITE_OWNER = "Metin Altinsoy";
export const SITE_EMAIL = "info@saubermatik-reinigung.de";
/** Profile der Firma bei Google und Instagram. Nur Links, die Seite lädt von dort nichts. */
export const SITE_GOOGLE = "https://maps.google.com/maps?cid=9918972966359994253";
export const SITE_INSTAGRAM = "https://www.instagram.com/saubermatik_reinigungsservice";

/** Stand aus dem Google-Profil. Zahl und Datum regelmäßig prüfen. Nichts schätzen. */
export const BEWERTUNGEN = { anzahl: 30, stand: "2026-12-27" } as const;

export const SITE_CLAIM = "Sauber. Zuverlässig. Vor Ort.";

/** Kanonische Geschäftsnummer. `NEXT_PUBLIC_BUSINESS_PHONE` überschreibt sie, falls gesetzt. */
export const SITE_PHONE = "+4915129860059";

/** Zeiten, in denen wir erreichbar sind. Eine Quelle für Text und strukturierte Daten. */
export const SITE_HOURS = {
  // Feste Leerzeichen, damit die Uhrzeit nicht umbricht.
  text: "Mo bis Sa, 8\u00a0bis\u00a022\u00a0Uhr",
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens: "08:00",
  closes: "22:00",
} as const;

/** WhatsApp-Nummer ohne Plus und Leerzeichen. */
export const SITE_WHATSAPP = "4915129860059";
