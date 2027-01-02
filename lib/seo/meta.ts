import type { Metadata } from "next";
import type { Bild, PageContent } from "@/content/types";
import { MODELLE } from "@/lib/config/modelle";
import { PHOTOS } from "@/lib/config/photos";
import { SITE_NAME } from "@/lib/config/site";

/** Vorschaubilder für geteilte Links, 1200 × 630. Die Dateien baut scripts/vorschaubilder.mjs. */
const STANDARDBILD = { url: "/og/saubermatik.jpg", alt: "3D-Modell eines Bürogebäudes mit gläsernem Treppenturm. Eine Person reinigt das Glas vom Gehweg aus. Daneben steht: Gebäudereinigung im Zollernalbkreis." };

export function vorschaubild(bild?: Bild) {
  if (bild && "modell" in bild) return { url: `/og/modell-${bild.modell}.jpg`, alt: MODELLE[bild.modell].alt };
  if (bild && "photo" in bild) return { url: `/og/foto-${bild.photo}.jpg`, alt: PHOTOS[bild.photo].alt };
  return STANDARDBILD;
}

type Input = {
  /** Ohne Firmennamen. Der Zusatz „| Saubermatik“ kommt aus app/layout.tsx. */
  title: string;
  description: string;
  path: string;
  /** Bild im Seitenkopf. Danach richtet sich das Vorschaubild. */
  bild?: Bild;
  type?: "website" | "article";
  /** Tag der letzten Änderung, nur für Artikel. */
  updatedAt?: string;
  noindex?: boolean;
  /** Titel ohne Zusatz, wenn der Name schon enthalten ist. */
  absoluteTitle?: boolean;
};

/** Titel, Beschreibung, kanonische Adresse und Vorschau für eine Seite. Jede Seite nutzt diesen Helfer. */
export function pageMeta({ title, description, path, bild, type = "website", updatedAt, noindex = false, absoluteTitle = false }: Input): Metadata {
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
      images: [{ ...vorschaubild(bild), width: 1200, height: 630 }],
      ...(type === "article" ? { type, modifiedTime: updatedAt } : { type }),
    },
    twitter: { card: "summary_large_image" },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Dasselbe für Seiten aus content/. */
export function contentMeta(content: Pick<PageContent, "meta" | "path" | "bild">, extra?: Partial<Input>): Metadata {
  return pageMeta({ ...content.meta, path: content.path, bild: content.bild, ...extra });
}
