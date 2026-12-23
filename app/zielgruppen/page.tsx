import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { BRANCHEN } from "@/content/seiten/branchen";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({ ...BRANCHEN.meta, path: BRANCHEN.path });

export default function BranchenPage() {
  return <Inhaltsseite content={BRANCHEN} />;
}
