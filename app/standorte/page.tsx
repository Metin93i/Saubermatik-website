import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { EINSATZGEBIET } from "@/content/seiten/einsatzgebiet";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({ ...EINSATZGEBIET.meta, path: EINSATZGEBIET.path });

export default function EinsatzgebietPage() {
  return <Inhaltsseite content={EINSATZGEBIET} />;
}
