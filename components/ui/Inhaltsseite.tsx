import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { Abschluss } from "@/components/ui/Abschluss";
import { Bloecke } from "@/components/ui/Bloecke";
import { Button } from "@/components/ui/Button";
import { Fotoreihe } from "@/components/ui/Fotoreihe";
import { Fragen } from "@/components/ui/Fragen";
import { Schaufenster, type Auslage } from "@/components/ui/Schaufenster";
import { Seitenkopf } from "@/components/ui/Seitenkopf";
import { Verzeichnis } from "@/components/ui/Verzeichnis";
import { Zeilen } from "@/components/ui/Zeilen";
import type { Abschnitt, PageContent } from "@/content/types";
import { MODELLE, modellBlick } from "@/lib/config/modelle";
import { REQUEST_HREF, REQUEST_LABEL, anfrageLink, whatsappSatz } from "@/lib/config/navigation";
import { PHOTOS } from "@/lib/config/photos";
import { formatDate } from "@/lib/content/plain";
import { breadcrumbNode, faqNode, type Crumb, type JsonLdNode } from "@/lib/seo/jsonld";

/** Bilder für das Schaufenster. Nur wenn jede Zeile der Liste ein Bild hat. */
function auslagenVon(section: Abschnitt): Auslage[] | null {
  const [block] = section.blocks;
  if (section.layout === "breit" || block?.kind !== "links") return null;
  const auslagen = block.items.flatMap(({ href, bild }): Auslage[] => {
    if (!bild) return [];
    return "modell" in bild
      ? [{ href, src: MODELLE[bild.modell].src, position: bild.position ?? modellBlick(bild.modell), modell: true }]
      : [{ href, src: PHOTOS[bild.photo].src, position: bild.position ?? "50% 50%", modell: false }];
  });
  return auslagen.length === block.items.length ? auslagen : null;
}

/** Breite Abschnitte, die mit Schritten beginnen, füllen sich beim Scrollen orange, wie der Abschluss. */
const istAblauf = (s: Abschnitt) => s.layout === "breit" && s.blocks[0]?.kind === "schritte";

/**
 * Ein Abschnitt: Überschrift links, Inhalt rechts. Mit `layout: "breit"` steht die Überschrift oben.
 * Der Knopf steht am Schreibtisch unter der Überschrift, am Handy nach dem Text.
 */
export function InhaltsAbschnitt({ section, weiss = false, anfrage = REQUEST_HREF, knopfText = REQUEST_LABEL }: { section: Abschnitt; weiss?: boolean; anfrage?: string; knopfText?: string }) {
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
    <section className={`abschnitt ${istAblauf(section) ? "orangezug" : weiss ? "bg-weiss" : ""}`} aria-labelledby={section.id}>
      <div className={`wrap ${breit ? "" : "grid gap-x-6 gap-y-7 lg:grid-cols-12"} ${section.knopf ? "lg:grid-rows-[auto_1fr]" : ""}`}>
        <h2 id={section.id} className={breit ? "mb-9 max-w-[18em] lg:mb-14" : section.knopf ? "lg:col-span-5 lg:pr-12 lg:wrap-normal" : "titel-links"}>
          {section.title}
        </h2>
        <div className={breit ? "" : `lg:col-span-7 lg:col-start-6 ${section.knopf ? "lg:row-span-2" : ""}`}>
          <Bloecke blocks={section.blocks} breit={breit} />
        </div>
        {section.knopf ? (
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <Button href={anfrage}>{knopfText}</Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

type Props = {
  content: PageContent;
  /** Seiten zwischen Startseite und dieser Seite. */
  parents?: readonly Crumb[];
  /** Weitere strukturierte Daten. */
  nodes?: readonly JsonLdNode[];
  size?: "gross" | "lang";
  /** Eigener Inhalt im Seitenkopf statt eines Bildes. */
  fenster?: ReactNode;
  /** Eigener Abschnitt direkt unter dem Seitenkopf. */
  nachKopf?: ReactNode;
  /** Links zu allen Abschnitten unter dem Seitenkopf. Für lange Ratgeber. */
  verzeichnis?: boolean;
};

/** Gemeinsamer Aufbau von Leistungen, Branchen, Orten und Ratgeber. */
export function Inhaltsseite({ content, parents = [], nodes = [], size, fenster, nachKopf, verzeichnis = false }: Props) {
  const crumbs: Crumb[] = [{ name: "Startseite", path: "/" }, ...parents, { name: content.crumb, path: content.path }];
  const { sections, faq, related } = content;
  const anfrage = anfrageLink(content.path);
  // Weiß und Papier wechseln sich ab, auch bei den Fragen und bei „Passt dazu“.
  const fragenWeiss = sections.length % 2 === 0;
  const verwandtWeiss = faq?.length ? !fragenWeiss : fragenWeiss;
  return (
    <div className="inhaltsseite">
      <Seitenkopf crumbs={crumbs} title={content.h1} lead={content.lead} bild={content.bild} fenster={fenster} facts={content.facts} cta={anfrage} size={size} knopfText={content.knopfText} direkt={content.direkt ? whatsappSatz(content.path) : undefined} bewertung={content.bewertung} />
      {content.fotos ? <Fotoreihe photos={content.fotos} /> : null}
      {nachKopf}
      {verzeichnis ? (
        <nav className="wrap grid gap-x-6 gap-y-4 py-9 lg:grid-cols-12 lg:py-12" aria-labelledby="verzeichnis">
          <h2 id="verzeichnis" className="text-[1.1875rem] lg:col-span-5">
            Auf dieser Seite
          </h2>
          <div className="lg:col-span-7 lg:col-start-6">
            <Verzeichnis sections={sections} />
          </div>
        </nav>
      ) : null}
      {sections.map((section, i) => (
        <InhaltsAbschnitt key={section.id} section={section} weiss={i % 2 === 0} anfrage={anfrage} knopfText={content.knopfText} />
      ))}
      {faq?.length ? <Fragen items={faq} weiss={fragenWeiss} /> : null}
      {related ? (
        <section className={`abschnitt ${verwandtWeiss ? "bg-weiss" : ""}`} aria-labelledby="passt-dazu">
          <div className="wrap">
            <h2 id="passt-dazu">{related.title ?? "Passt dazu"}</h2>
            <Zeilen items={related.items} className="mt-8 lg:mt-12" />
          </div>
        </section>
      ) : null}
      <p className={`wrap type-klein pb-10 text-grau ${related && !verwandtWeiss ? "" : "pt-10"}`}>
        Stand: <time dateTime={content.updatedAt}>{formatDate(content.updatedAt)}</time>
      </p>
      <Abschluss title={content.cta.title} text={content.cta.text} photo={content.cta.photo} href={anfrage} />
      <JsonLd nodes={[breadcrumbNode(crumbs), ...nodes, ...(faq?.length ? [faqNode(faq)] : [])]} />
    </div>
  );
}
