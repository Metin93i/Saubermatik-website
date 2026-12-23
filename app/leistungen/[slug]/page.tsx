import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { SERVICE_CONTENT } from "@/content/leistungen";
import { CITIES, REGULAR_CITIES } from "@/lib/config/cities";
import { requestHref } from "@/lib/config/navigation";
import { SERVICES, getService, isServiceSlug } from "@/lib/config/services";
import { serviceNode } from "@/lib/seo/jsonld";
import { contentMeta } from "@/lib/seo/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

async function getContent(params: Props["params"]) {
  const { slug } = await params;
  const content = isServiceSlug(slug) ? SERVICE_CONTENT[slug] : undefined;
  if (!content) notFound();
  return content;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const content = await getContent(params);
  return contentMeta(content);
}

export default async function LeistungPage({ params }: Props) {
  const content = await getContent(params);
  return (
    <Inhaltsseite
      content={content}
      parents={[{ name: "Leistungen", path: "/leistungen" }]}
      request={requestHref({ leistung: content.slug })}
      nodes={[
        serviceNode({
          name: content.crumb,
          description: content.meta.description,
          path: content.path,
          serviceType: content.serviceType,
          orte: getService(content.slug).fern ? CITIES : REGULAR_CITIES,
        }),
      ]}
    />
  );
}
