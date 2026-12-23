import type { CSSProperties, ReactNode } from "react";
import { grundfarbe } from "@/components/three/grund";
import { SceneFrame } from "@/components/three/SceneFrame";
import { SCENES } from "@/components/three/scenes";
import { Bild } from "@/components/ui/Bild";
import { Button } from "@/components/ui/Button";
import { Gebietskarte } from "@/components/ui/Gebietskarte";
import { Satz } from "@/components/ui/Satz";
import { Seitenpfad } from "@/components/ui/Seitenpfad";
import type { Angabe, Bild as BildAngabe } from "@/content/types";
import { REQUEST_HREF, REQUEST_LABEL } from "@/lib/config/navigation";
import { PHOTOS } from "@/lib/config/photos";
import { getBusinessPhone } from "@/lib/phone";
import type { Crumb } from "@/lib/seo/jsonld";

const SIZES = "(min-width: 64rem) 60vw, 100vw";

function Fenster({ bild }: { bild: BildAngabe }) {
  if ("karte" in bild) {
    return (
      <div className="skopf__bild skopf__bild--karte">
        <Gebietskarte highlight={bild.karte} />
      </div>
    );
  }
  if ("photo" in bild) {
    const p = PHOTOS[bild.photo];
    return (
      <div className="skopf__bild" data-fahrt={bild.fahrt}>
        <Bild src={p.src} alt={p.alt} sizes={SIZES} vorrang className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: bild.position }} />
      </div>
    );
  }
  const s = SCENES[bild.scene];
  return (
    <div className="skopf__bild" style={{ "--grund": grundfarbe(bild.scene) } as CSSProperties}>
      {bild.live ? (
        <SceneFrame scene={bild.scene} alt={s.alt} sizes={SIZES} priority />
      ) : (
        <Bild src={s.poster} alt={s.alt} sizes={SIZES} vorrang className="absolute inset-0 h-full w-full object-cover object-left" />
      )}
    </div>
  );
}

function Fakten({ facts, daneben = false }: { facts: readonly Angabe[]; daneben?: boolean }) {
  return (
    <dl className={`skopf__fakten ${daneben ? "skopf__fakten--daneben linie-oben" : ""}`} style={{ "--n": facts.length } as CSSProperties}>
      {facts.map((f) => (
        <div key={f.term}>
          <dt>{f.term}</dt>
          <dd>
            <Satz>{f.text}</Satz>
          </dd>
        </div>
      ))}
    </dl>
  );
}

type Props = {
  crumbs: readonly Crumb[];
  title: string;
  lead?: ReactNode;
  bild?: BildAngabe;
  /** Eigener Inhalt an der Stelle des Bildes. */
  fenster?: ReactNode;
  facts?: readonly Angabe[];
  /** Ziel des Hauptknopfs. `false`: kein Knopf. */
  cta?: string | false;
  /** „lang“ für Fragen und Artikel: kleinere Schrift, mehr Wörter je Zeile. */
  size?: "gross" | "lang";
  children?: ReactNode;
};

/** Kopf jeder Unterseite: Pfad, Titel über die ganze Breite, darunter Antwort links und Fenster rechts. */
export function Seitenkopf({ crumbs, title, lead, bild, fenster, facts, cta = REQUEST_HREF, size = "gross", children }: Props) {
  const phone = getBusinessPhone();
  // Die Karte ist hoch. Daneben ist Platz für die Angaben, sonst stehen sie unter dem Bild.
  const daneben = Boolean(facts?.length && bild && "karte" in bild);
  return (
    <header className="skopf" data-bild={bild || fenster ? "ja" : "nein"}>
      <div className="wrap">
        <Seitenpfad items={crumbs} />
        <h1 className="skopf__titel" data-size={size}>
          {title}
        </h1>
      </div>
      {lead || cta || children || bild || fenster ? (
        <div className="skopf__zeile">
          <div className="skopf__text">
            {lead ? <p className="type-lead">{typeof lead === "string" ? <Satz>{lead}</Satz> : lead}</p> : null}
            {cta ? (
              <div data-kopfknoepfe className="mt-7 flex flex-wrap gap-3">
                <Button href={cta}>{REQUEST_LABEL}</Button>
                <Button href={phone.telHref} variant="linie">
                  Anrufen
                </Button>
              </div>
            ) : null}
            {children}
          </div>
          {facts && daneben ? <Fakten facts={facts} daneben /> : null}
          {fenster ?? (bild ? <Fenster bild={bild} /> : null)}
        </div>
      ) : null}
      {facts?.length && !daneben ? (
        <div className="wrap">
          <Fakten facts={facts} />
        </div>
      ) : null}
    </header>
  );
}
