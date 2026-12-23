import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { ARBEITSWEISE } from "@/content/seiten/arbeitsweise";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({ ...ARBEITSWEISE.meta, path: ARBEITSWEISE.path });

export default function ArbeitsweisePage() {
  return <Inhaltsseite content={ARBEITSWEISE} />;
}
