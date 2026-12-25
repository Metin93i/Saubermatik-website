import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/jsonld";

/**
 * Alle Suchmaschinen und KI-Dienste dürfen die Seite lesen. Eine gemeinsame Regel genügt.
 * Eine eigene Gruppe für einzelne Bots würde die allgemeine Regel für diese Bots aufheben.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
