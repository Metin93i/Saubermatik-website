import type { Metadata } from "next";
import { Inhaltsseite } from "@/components/ui/Inhaltsseite";
import { EINSATZGEBIET } from "@/content/seiten/einsatzgebiet";
import { contentMeta } from "@/lib/seo/meta";

export const metadata: Metadata = contentMeta(EINSATZGEBIET);

export default function EinsatzgebietPage() {
  return <Inhaltsseite content={EINSATZGEBIET} />;
}
