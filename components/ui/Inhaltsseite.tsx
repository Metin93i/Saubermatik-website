import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { grundfarbe } from "@/components/three/grund";
import { SCENES } from "@/components/three/scenes";
import { Abschluss } from "@/components/ui/Abschluss";
import { Bloecke } from "@/components/ui/Bloecke";
import { Fragen } from "@/components/ui/Fragen";
import { Schaufenster, type Auslage } from "@/components/ui/Schaufenster";
import { Seitenkopf } from "@/components/ui/Seitenkopf";
import { Zeilen } from "@/components/ui/Zeilen";
import type { Abschnitt, PageContent } from "@/content/types";
import { REQUEST_HREF } from "@/lib/config/navigation";
import { PHOTOS } from "@/lib/config/photos";
import { formatDate } from "@/lib/content/plain";
import { breadcrumbNode, faqNode, type Crumb, type JsonLdNode } from "@/lib/seo/jsonld";

/** Bilder für das Schaufenster. Nur wenn jede Zeile der Liste ein Bild hat. */
function auslagenVon(section: Abschnitt): Auslage[] | null {
  const [block] = section.blocks;
  if (section.layout === "breit" || block?.kind !== "links") return null;
  const auslagen = block.items.flatMap(({ href, bild }): Auslage[] => {
    if (!bild) return [];
    return "scene" in bild
      ? [{ href, src: SCENES[bild.scene].poster, grund: grundfarbe(bild.scene), position: "0 50%" }]
      : [{ href, src: PHOTOS[bild.photo].src, grund: "transparent", position: bild.position ?? "50% 50%" }];
  });
  return auslagen.length === block.items.length ? auslagen : null;
}

/** Ein Abschnitt: Überschrift links, Inhalt rechts. Mit `layout: "breit"` steht die Überschrift oben. */
export function InhaltsAbschnitt({ section, weiss = false }: { section: Abschnitt; weiss?: boolean }) {
  const breit = section.layout === "breit";
  const auslagen = auslagenVon(section);
  if (auslagen) {
    return (
      <section className={`abschnitt ${weiss ? "bg-weiss" : ""}`} aria-labelledby={section.id}>
        <Schaufenster id={section.id} title={section.title} auslagen={auslagen}>
          <Bloecke blocks={section.blocks} />
        </Schaufenster>
      </section>
    );
  }
  return (
    <section className={`abschnitt ${weiss ? "bg-weiss" : ""}`} aria-labelledby={section.id}>
      <div className={`wrap ${breit ? "" : "grid gap-x-6 gap-y-7 lg:grid-cols-12"}`}>
        <h2 id={section.id} className={breit ? "mb-9 max-w-[18em] lg:mb-14" : "lg:sticky lg:top-[calc(var(--kopf)+2rem)] lg:col-span-4 lg:self-start"}>
          {section.title}
        </h2>
        <div className={breit ? "" : "lg:col-span-7 lg:col-start-6"}>
          <Bloecke blocks={section.blocks} breit={breit} />
        </div>
      </div>
    </section>
  );
}

type Props = {
  content: PageContent;
  /** Seiten zwischen Startseite und dieser Seite. */
  parents?: readonly Crumb[];
  /** Ziel des Anfrageknopfs, zum Beispiel mit vorgewählter Leistung. */
  request?: string;
  /** Weitere strukturierte Daten. */
  nodes?: readonly JsonLdNode[];
  size?: "gross" | "lang";
  /** Eigener Inhalt im Seitenkopf statt eines Bildes. */
  fenster?: ReactNode;
  /** Eigene Abschnitte nach den Inhalten, zum Beispiel eine Karte. */
  children?: ReactNode;
};

/** Gemeinsamer Aufbau von Leistungen, Branchen, Orten und Ratgeber. */
export function Inhaltsseite({ content, parents = [], request = REQUEST_HREF, nodes = [], size, fenster, children }: Props) {
  const crumbs: Crumb[] = [{ name: "Startseite", path: "/" }, ...parents, { name: content.crumb, path: content.path }];
  const { sections, faq, related } = content;
  return (
    <div className="inhaltsseite">
      <Seitenkopf crumbs={crumbs} title={content.h1} lead={content.lead} bild={content.bild} fenster={fenster} facts={content.facts} cta={request} size={size} />
      {sections.map((section, i) => (
        <InhaltsAbschnitt key={section.id} section={section} weiss={i % 2 === 0} />
      ))}
      {children}
      {faq?.length ? <Fragen items={faq} weiss={!children && sections.length % 2 === 0} /> : null}
      {related ? (
        <section className="abschnitt" aria-labelledby="passt-dazu">
          <div className="wrap">
            <h2 id="passt-dazu">{related.title ?? "Passt dazu"}</h2>
            <Zeilen items={related.items} className="mt-8 lg:mt-12" />
          </div>
        </section>
      ) : null}
      <p className={`wrap type-klein pb-10 text-grau ${related ? "" : "pt-10"}`}>
        Stand: <time dateTime={content.updatedAt}>{formatDate(content.updatedAt)}</time>
      </p>
      <Abschluss title={content.cta.title} text={content.cta.text} href={request} />
      <JsonLd nodes={[breadcrumbNode(crumbs), ...nodes, ...(faq?.length ? [faqNode(faq)] : [])]} />
    </div>
  );
}
