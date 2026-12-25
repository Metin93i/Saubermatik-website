import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { LEISTUNGEN } from "@/content/seiten/leistungen";
import { contentMeta } from "@/lib/seo/meta";

export const metadata: Metadata = contentMeta(LEISTUNGEN);

export default function LeistungenPage() {
  return <Inhaltsseite content={LEISTUNGEN} />;
}
