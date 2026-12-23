import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Bewerbung } from "@/components/anfrage/Bewerbung";
import { InhaltsAbschnitt } from "@/components/ui/Inhaltsseite";
import { Seitenkopf } from "@/components/ui/Seitenkopf";
import { KARRIERE, KARRIERE_ABSCHNITTE } from "@/content/seiten/karriere";
import { breadcrumbNode } from "@/lib/seo/jsonld";
import { pageMeta } from "@/lib/seo/meta";

export const metadata: Metadata = pageMeta({ ...KARRIERE.meta, path: KARRIERE.path });

const CRUMBS = [
  { name: "Startseite", path: "/" },
  { name: KARRIERE.crumb, path: KARRIERE.path },
];

export default function KarrierePage() {
  return (
    <div className="inhaltsseite">
      <Seitenkopf crumbs={CRUMBS} title={KARRIERE.h1} lead={KARRIERE.lead} cta={false} />
      {KARRIERE_ABSCHNITTE.map((section, i) => (
        <InhaltsAbschnitt key={section.id} section={section} weiss={i % 2 === 0} />
      ))}
      <section className="abschnitt bg-weiss" aria-labelledby="bewerbung">
        <div className="wrap grid gap-x-6 gap-y-7 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="bewerbung">Schreiben Sie uns</h2>
            <p className="mt-4 max-w-[30rem]">Ihre Nachricht liest der Inhaber persönlich.</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Bewerbung />
          </div>
        </div>
      </section>
      <JsonLd nodes={[breadcrumbNode(CRUMBS)]} />
    </div>
  );
}
