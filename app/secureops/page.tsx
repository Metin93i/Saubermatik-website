import type { Metadata } from "next";
import { MeldeProbe } from "@/components/secureops/MeldeProbe";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { SECUREOPS } from "@/content/seiten/secureops";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({ ...SECUREOPS.meta, path: SECUREOPS.path });

export default function SecureOpsPage() {
  return <Inhaltsseite content={SECUREOPS} fenster={<MeldeProbe />} />;
}
