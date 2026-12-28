import type { Metadata } from "next";
import { MeldeProbe } from "@/components/secureops/MeldeProbe";
import { PortalBilder } from "@/components/secureops/PortalBilder";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { SECUREOPS } from "@/content/seiten/secureops";
import { contentMeta } from "@/lib/seo/meta";

export const metadata: Metadata = contentMeta(SECUREOPS);

export default function SecureOpsPage() {
  return <Inhaltsseite content={SECUREOPS} fenster={<MeldeProbe />} nachKopf={<PortalBilder />} />;
}
