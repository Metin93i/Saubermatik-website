import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { LEISTUNGEN } from "@/content/seiten/leistungen";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({ ...LEISTUNGEN.meta, path: LEISTUNGEN.path });

export default function LeistungenPage() {
  return <Inhaltsseite content={LEISTUNGEN} />;
}
