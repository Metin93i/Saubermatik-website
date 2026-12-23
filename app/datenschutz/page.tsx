import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Rechtstext } from "@/components/ui/Rechtstext";
import { Seitenkopf } from "@/components/ui/Seitenkopf";
import { DATENSCHUTZ, DATENSCHUTZ_ABSCHNITTE } from "@/content/seiten/datenschutz";
import { formatDate } from "@/lib/content/plain";
import { breadcrumbNode } from "@/lib/seo/jsonld";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({ ...DATENSCHUTZ.meta, path: DATENSCHUTZ.path });

const CRUMBS = [
  { name: "Startseite", path: "/" },
  { name: DATENSCHUTZ.crumb, path: DATENSCHUTZ.path },
];

export default function DatenschutzPage() {
  return (
    <div className="inhaltsseite">
      <Seitenkopf crumbs={CRUMBS} title={DATENSCHUTZ.h1} lead={DATENSCHUTZ.lead} cta={false} size="lang">
        <p className="type-klein mt-5 text-grau">
          Stand: <time dateTime={DATENSCHUTZ.updatedAt}>{formatDate(DATENSCHUTZ.updatedAt)}</time>
        </p>
      </Seitenkopf>
      <Rechtstext sections={DATENSCHUTZ_ABSCHNITTE} verzeichnis />
      <JsonLd nodes={[breadcrumbNode(CRUMBS)]} />
    </div>
  );
}
