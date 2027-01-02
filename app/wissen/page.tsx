import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { RATGEBER } from "@/content/seiten/ratgeber";
import { contentMeta } from "@/lib/seo/meta";

export const metadata: Metadata = contentMeta(RATGEBER);

export default function RatgeberPage() {
  return <Inhaltsseite content={RATGEBER} />;
}
