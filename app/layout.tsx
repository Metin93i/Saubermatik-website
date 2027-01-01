import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Sprungmarken } from "@/components/Sprungmarken";
import { StructuredData } from "@/components/StructuredData";
import { getSiteOrigin } from "@/lib/seo/site-origin";
import "./stile.css";

/** Archivo mit Breitenachse, selbst gehostet. Lizenz: app/fonts/OFL.txt */
const archivo = localFont({
  src: "./fonts/archivo-var.woff2",
  variable: "--font-archivo",
  weight: "400 800",
  style: "normal",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "80% 125%" }],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteOrigin()),
  title: {
    default: "Gebäudereinigung im Zollernalbkreis | Saubermatik",
    template: "%s | Saubermatik",
  },
  description:
    "Reinigungsservice aus Meßstetten für den Zollernalbkreis, Rottweil und Umgebung: Büro, Treppenhaus, Fenster und Grünpflege. Besichtigung und Angebot kostenlos.",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f3f5f4",
  colorScheme: "only light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={archivo.variable}>
      <body className="flex min-h-svh flex-col">
        <a href="#inhalt" className="sprung">
          Zum Inhalt springen
        </a>
        <SiteHeader />
        <main id="inhalt" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileStickyCta />
        <Sprungmarken />
        <StructuredData />
      </body>
    </html>
  );
}
