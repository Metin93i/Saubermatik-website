/** Öffentliche Adresse der Website. */
export const SITE_ORIGIN_FALLBACK = "https://www.saubermatik-reinigung.de";

/**
 * Adresse für kanonische Links, Sitemap und strukturierte Daten.
 * `NEXT_PUBLIC_SITE_URL` gilt nur, wenn dort eine echte https-Adresse steht.
 * So landet nie „localhost“ auf der veröffentlichten Seite.
 */
export function getSiteOrigin(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && URL.canParse(raw)) {
    const url = new URL(raw);
    if (url.protocol === "https:" && url.hostname.includes(".")) return url.origin;
  }
  return SITE_ORIGIN_FALLBACK;
}
