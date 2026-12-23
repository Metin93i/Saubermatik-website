import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { UEBER_UNS } from "@/content/seiten/ueber-uns";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({ ...UEBER_UNS.meta, path: UEBER_UNS.path });

export default function UeberUnsPage() {
  return <Inhaltsseite content={UEBER_UNS} />;
}
