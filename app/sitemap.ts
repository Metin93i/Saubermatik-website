import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/jsonld";
import { ALLE_SEITEN } from "@/lib/seo/pages";

/** `lastModified` ist der echte Tag der letzten inhaltlichen Änderung, nie das Datum des Builds. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ALLE_SEITEN.map(({ path, updatedAt }) => ({ url: absoluteUrl(path), lastModified: updatedAt }));
}
