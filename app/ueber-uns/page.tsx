import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { UEBER_UNS } from "@/content/seiten/ueber-uns";
import { contentMeta } from "@/lib/seo/meta";

export const metadata: Metadata = contentMeta(UEBER_UNS);

export default function UeberUnsPage() {
  return <Inhaltsseite content={UEBER_UNS} />;
}
