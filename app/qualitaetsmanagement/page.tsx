import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { ARBEITSWEISE } from "@/content/seiten/arbeitsweise";
import { contentMeta } from "@/lib/seo/meta";

export const metadata: Metadata = contentMeta(ARBEITSWEISE);

export default function ArbeitsweisePage() {
  return <Inhaltsseite content={ARBEITSWEISE} />;
}
