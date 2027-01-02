import type { NextConfig } from "next";
import { WEITERLEITUNGEN } from "./lib/seo/redirects";

const isDev = process.env.NODE_ENV === "development";

/**
 * Erlaubt nur Inhalte vom eigenen Server. Das sichert technisch ab, was in der Datenschutzerklärung steht:
 * keine Schriften, Karten, Bilder oder Statistik von anderen Anbietern.
 * `unsafe-inline` braucht Next.js für vorab gebaute Seiten. `unsafe-eval` und `ws:` gelten nur beim Entwickeln.
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Titel und Beschreibung stehen für jeden Besucher und jeden Bot im Kopf der Seite.
  htmlLimitedBots: /.*/,
  // Alle Bilder liegen in fertigen Größen in public/bild, siehe scripts/bilder.mjs. Der Bilddienst von Next.js bleibt aus.
  images: { unoptimized: true },
  // Sonst schreibt `next dev` eigene Abschnitte in AGENTS.md. Dort stehen nur die Regeln des Inhabers.
  agentRules: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    // Ohne „www“ gibt es die Website nur als Weiterleitung. Sonst stünde jede Seite doppelt bei Google.
    const ohneWww = {
      source: "/:path*",
      has: [{ type: "host" as const, value: "saubermatik-reinigung.de" }],
      destination: "https://www.saubermatik-reinigung.de/:path*",
      statusCode: 301,
    };
    return [ohneWww, ...WEITERLEITUNGEN];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Der Browser ruft die Seite ein halbes Jahr lang nur noch verschlüsselt auf. Unterseiten wie mail. sind nicht betroffen.
          { key: "Strict-Transport-Security", value: "max-age=15552000" },
        ],
      },
      // Der Name enthält eine Prüfsumme, die Datei ändert sich nie.
      { source: "/bild/:datei*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // Die Bilder des Startfilms. Neue Bilder bekommen einen neuen Ordner (v2, v3 ...).
      { source: "/film/:datei*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // Logo, Vorschaubilder und Originale: einen Tag behalten, danach im Hintergrund erneuern.
      ...["/logo.svg", "/logo-hell.svg", "/logo.png", "/og/:datei*", "/video/:datei*", "/3d/:datei*", "/images/:datei*"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      })),
    ];
  },
};

export default nextConfig;
