import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { BRANCHEN } from "@/content/seiten/branchen";
import { contentMeta } from "@/lib/seo/meta";

export const metadata: Metadata = contentMeta(BRANCHEN);

export default function BranchenPage() {
  return <Inhaltsseite content={BRANCHEN} />;
}
