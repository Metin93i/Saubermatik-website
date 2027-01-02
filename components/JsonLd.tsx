import type { JsonLdNode } from "@/lib/seo/jsonld";

/** Schreibt strukturierte Daten ins HTML. Das Zeichen „<“ wird maskiert. */
export function JsonLd({ nodes }: { nodes: readonly JsonLdNode[] }) {
  if (nodes.length === 0) return null;
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replaceAll("<", "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
