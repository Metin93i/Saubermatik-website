import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { RATGEBER } from "@/content/seiten/ratgeber";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({ ...RATGEBER.meta, path: RATGEBER.path });

export default function RatgeberPage() {
  return <Inhaltsseite content={RATGEBER} />;
}
