import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { AUDIENCE_CONTENT } from "@/content/branchen";
import { ortsliste } from "@/content/gebiet";
import { REGULAR_CITIES } from "@/lib/config/cities";
import { serviceNode } from "@/lib/seo/jsonld";
import { contentMeta } from "@/lib/seo/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return AUDIENCE_CONTENT.map((c) => ({ slug: c.slug }));
}

async function getContent(params: Props["params"]) {
  const { slug } = await params;
  const content = AUDIENCE_CONTENT.find((c) => c.slug === slug);
  if (!content) notFound();
  return content;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const content = await getContent(params);
  return contentMeta(content);
}

export default async function BranchePage({ params }: Props) {
  const content = await getContent(params);
  return (
    <Inhaltsseite
      content={{ ...content, sections: [...content.sections, ortsliste(content.wo, false)] }}
      parents={[{ name: "Branchen", path: "/zielgruppen" }]}
      nodes={[
        serviceNode({
          name: content.h1,
          description: content.meta.description,
          path: content.path,
          serviceType: content.serviceType,
          orte: REGULAR_CITIES,
        }),
      ]}
    />
  );
}
