import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/config/site";

const DEFAULT_IMAGE = { url: "/og/saubermatik.jpg", width: 1200, height: 630, alt: "Saubermatik Gebäudereinigung aus Meßstetten" };

type Input = {
  /** Ohne Firmennamen. Der Zusatz „| Saubermatik“ kommt aus app/layout.tsx. */
  title: string;
  description: string;
  path: string;
  /** Vorschaubild in public/og, 1200 × 630. */
  image?: { url: string; alt: string };
  type?: "website" | "article";
  /** Tag der letzten Änderung, nur für Artikel. */
  updatedAt?: string;
  noindex?: boolean;
  /** Titel ohne Zusatz, wenn der Name schon enthalten ist. */
  absoluteTitle?: boolean;
};

/** Titel, Beschreibung, kanonische Adresse und Vorschau für eine Seite. Jede Seite nutzt diesen Helfer. */
export function pageMeta({ title, description, path, image, type = "website", updatedAt, noindex = false, absoluteTitle = false }: Input): Metadata {
  const images = [image ? { ...image, width: 1200, height: 630 } : DEFAULT_IMAGE];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "de_DE",
      images,
      ...(type === "article" ? { type, modifiedTime: updatedAt } : { type }),
    },
    twitter: { card: "summary_large_image" },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
