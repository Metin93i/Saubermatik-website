import { JsonLd } from "@/components/JsonLd";
import { organizationNode, websiteNode } from "@/lib/seo/jsonld";

/** Betrieb und Website. Steht auf jeder Seite einmal. */
export function StructuredData() {
  return <JsonLd nodes={[organizationNode(), websiteNode()]} />;
}
