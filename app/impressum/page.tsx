import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Rechtstext } from "@/components/ui/Rechtstext";
import { Seitenkopf } from "@/components/ui/Seitenkopf";
import { IMPRESSUM, IMPRESSUM_ABSCHNITTE } from "@/content/seiten/impressum";
import { breadcrumbNode } from "@/lib/seo/jsonld";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({ ...IMPRESSUM.meta, path: IMPRESSUM.path });

const CRUMBS = [
  { name: "Startseite", path: "/" },
  { name: IMPRESSUM.crumb, path: IMPRESSUM.path },
];

export default function ImpressumPage() {
  return (
    <div className="inhaltsseite">
      <Seitenkopf crumbs={CRUMBS} title={IMPRESSUM.h1} cta={false} size="lang" />
      <Rechtstext sections={IMPRESSUM_ABSCHNITTE} />
      <JsonLd nodes={[breadcrumbNode(CRUMBS)]} />
    </div>
  );
}
