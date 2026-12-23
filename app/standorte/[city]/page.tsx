import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { CITY_CONTENT } from "@/content/orte";
import { CITY_PAGES } from "@/lib/config/cities";
import { requestHref } from "@/lib/config/navigation";
import { serviceNode } from "@/lib/seo/jsonld";
import { pageMeta } from "@/lib/seo/meta";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CITY_PAGES.map((c) => ({ city: c.slug }));
}

async function getContent(params: Props["params"]) {
  const { city } = await params;
  const found = CITY_PAGES.find((c) => c.slug === city);
  if (!found) notFound();
  return CITY_CONTENT[found.slug];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const content = await getContent(params);
  return pageMeta({ ...content.meta, path: content.path });
}

export default async function OrtPage({ params }: Props) {
  const content = await getContent(params);
  return (
    <Inhaltsseite
      content={content}
      parents={[{ name: "Einsatzgebiet", path: "/standorte" }]}
      request={requestHref({ ort: content.crumb })}
      nodes={[
        serviceNode({
          name: content.h1,
          description: content.meta.description,
          path: content.path,
          serviceType: "Gebäudereinigung",
          city: content.crumb,
        }),
      ]}
    />
  );
}
