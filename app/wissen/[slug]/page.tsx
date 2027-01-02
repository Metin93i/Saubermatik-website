import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { GUIDES } from "@/content/ratgeber";
import { articleNode } from "@/lib/seo/jsonld";
import { contentMeta, vorschaubild } from "@/lib/seo/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

async function getContent(params: Props["params"]) {
  const { slug } = await params;
  const content = GUIDES.find((g) => g.slug === slug);
  if (!content) notFound();
  return content;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const content = await getContent(params);
  return contentMeta(content, { type: "article", updatedAt: content.updatedAt });
}

export default async function RatgeberArtikelPage({ params }: Props) {
  const content = await getContent(params);
  return (
    <Inhaltsseite
      content={content}
      size="lang"
      verzeichnis
      parents={[{ name: "Ratgeber", path: "/wissen" }]}
      nodes={[
        articleNode({
          headline: content.h1,
          description: content.meta.description,
          path: content.path,
          image: vorschaubild(content.bild).url,
          updatedAt: content.updatedAt,
        }),
      ]}
    />
  );
}
