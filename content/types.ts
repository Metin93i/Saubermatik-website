import type { SceneId } from "@/components/three/scenes";
import type { Objektart } from "@/lib/anfrage/felder";
import type { CityPageSlug, CitySlug } from "@/lib/config/cities";
import type { PhotoId } from "@/lib/config/photos";
import type { ServiceSlug } from "@/lib/config/services";
import type { FaqItem } from "@/lib/seo/jsonld";

/** Text aus Inhalten. Erlaubt sind Links in der Form [Text](/pfad). */
export type Satz = string;

export type Angabe = { term: string; text: Satz };
export type Schritt = { title: string; text: Satz };

/** Bausteine der Inhaltsseiten. Die Darstellung liegt in components/ui/Bloecke.tsx. */
export type Block =
  /** `lang` nur für Sätze in einer anderen Sprache. */
  | { kind: "text"; text: Satz | readonly Satz[]; lang?: "en" }
  | { kind: "schritte"; items: readonly Schritt[] }
  | { kind: "liste"; items: readonly Satz[] }
  /** Was dazugehört und was nicht. */
  | { kind: "umfang"; ja: { title: string; items: readonly Satz[] }; nein: { title: string; items: readonly Satz[] } }
  | { kind: "tabelle"; caption: string; head: readonly string[]; rows: readonly (readonly Satz[])[] }
  | { kind: "angaben"; items: readonly Angabe[] }
  /** Vier Tuchfarben für vier Bereiche. */
  | { kind: "tuecher"; items: readonly { farbe: "rot" | "gelb" | "blau" | "gruen"; title: string; text: Satz }[] }
  | { kind: "foto"; photo: PhotoId; caption?: string }
  /** Rechtlicher oder sachlicher Hinweis in ruhiger Form. */
  | { kind: "hinweis"; text: Satz }
  /** Haben alle Zeilen ein `bild`, steht links ein Schaufenster. Es zeigt das Bild der Zeile, auf die jemand zeigt. */
  | { kind: "links"; items: readonly Linkzeile[] }
  /** Belege für Zahlen und Regeln. `stand` nennt, wann sie geprüft wurden. */
  | { kind: "quellen"; stand: string; items: readonly Quelle[]; zusatz?: string };

export type Quelle = { href: string; title: string };

export type Linkzeile = { href: string; title: string; line?: string; bild?: Ansicht };

export type Abschnitt = {
  id: string;
  title: string;
  blocks: readonly Block[];
  /** „breit“: Überschrift oben, Inhalt über die ganze Breite. Sonst steht die Überschrift links. */
  layout?: "breit";
};

/** Ansicht des Modells oder echtes Foto. */
export type Ansicht = { scene: SceneId; live?: boolean } | { photo: PhotoId; position?: string };

/** Was im Fenster des Seitenkopfs steht: Ansicht des Modells, echtes Foto oder Karte. */
export type Bild = Ansicht | { karte: CitySlug };

export type PageContent = {
  path: string;
  meta: { title: string; description: string };
  /** Name im Seitenpfad. */
  crumb: string;
  h1: string;
  /** Antwortet in 40 bis 70 Wörtern: was, für wen, wie, wo und wie es weitergeht. */
  lead: Satz;
  bild?: Bild;
  /** Vier kurze Angaben unter dem Seitenkopf. */
  facts?: readonly Angabe[];
  sections: readonly Abschnitt[];
  faq?: readonly FaqItem[];
  related?: { title?: string; items: readonly { href: string; title: string; line?: string }[] };
  cta: { title: string; text?: string };
  /** Tag der letzten inhaltlichen Änderung (JJJJ-MM-TT). Steht sichtbar auf der Seite und in der Sitemap. */
  updatedAt: string;
};

export type ServiceContent = PageContent & {
  slug: ServiceSlug;
  /** Bezeichnung der Leistung in den strukturierten Daten. */
  serviceType: string;
};

export type AudienceContent = PageContent & {
  slug: string;
  /** Diese Gebäudeart ist im Formular schon ausgewählt. */
  objekt: Objektart;
  serviceType: string;
};

export type CityContent = PageContent & {
  slug: CityPageSlug;
  /** Eine Zeile für die Übersicht der Orte. */
  line: string;
};

export type GuideContent = PageContent & {
  slug: string;
  /** Eine Zeile für die Übersicht der Ratgeber. */
  line: string;
};
