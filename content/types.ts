import type { CityPageSlug, CitySlug } from "@/lib/config/cities";
import type { ModellId } from "@/lib/config/modelle";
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
  /** `art: "nein"` für Dinge, die es nicht gibt. Dann sind die Quadrate leer. */
  | { kind: "liste"; items: readonly Satz[]; art?: "nein" }
  /** Was dazugehört und was nicht. */
  | { kind: "umfang"; ja: { title: string; items: readonly Satz[] }; nein: { title: string; items: readonly Satz[] } }
  | { kind: "tabelle"; caption: string; head: readonly string[]; rows: readonly (readonly Satz[])[] }
  | { kind: "angaben"; items: readonly Angabe[] }
  /** Mehrere kurze Bereiche in einem Abschnitt statt je einer eigenen Fläche. Auf Wunsch mit Foto daneben. */
  | { kind: "bereiche"; items: readonly { title: string; text: Satz }[]; photo?: PhotoId; position?: string }
  /** Vier Tuchfarben für vier Bereiche. */
  | { kind: "tuecher"; items: readonly { farbe: "rot" | "gelb" | "blau" | "gruen"; title: string; text: Satz }[] }
  | { kind: "foto"; photo: PhotoId; caption?: string }
  /** Zwei Fotos nebeneinander, im selben Ausschnitt. */
  | { kind: "fotos"; photos: readonly [PhotoId, PhotoId] }
  /** Derselbe Raum vor und nach der Reinigung, als 3D-Modell. Der Abzieher wischt beim Scrollen von links nach rechts. */
  | { kind: "vergleich" }
  /** Echte Aufnahmen als Raster, auf Wunsch mit dem Video. */
  | { kind: "galerie"; photos: readonly PhotoId[]; film?: true }
  /** Rechtlicher oder sachlicher Hinweis in ruhiger Form. */
  | { kind: "hinweis"; text: Satz }
  /** Haben alle Zeilen ein `bild`, steht links ein Schaufenster. Es zeigt das Bild der Zeile, auf die jemand zeigt. */
  | { kind: "links"; items: readonly Linkzeile[] }
  /** Belege für Zahlen und Regeln. `stand` nennt, wann sie recherchiert wurden. */
  | { kind: "quellen"; stand: string; items: readonly Quelle[]; zusatz?: string };

export type Quelle = { href: string; title: string };

export type Linkzeile = { href: string; title: string; line?: string; bild?: Ansicht };

export type Abschnitt = {
  id: string;
  title: string;
  blocks: readonly Block[];
  /** „breit“: Überschrift oben, Inhalt über die ganze Breite. Sonst steht die Überschrift links. */
  layout?: "breit";
  /** Knopf „Angebot anfragen“ zu diesem Abschnitt. Nur dort, wo es um Preis oder Angebot geht. */
  knopf?: true;
};

/** 3D-Modell oder echtes Foto. */
export type Ansicht = { modell: ModellId; position?: string } | { photo: PhotoId; position?: string };

/** Was im Fenster des Seitenkopfs steht: 3D-Modell, echtes Foto oder Karte. */
export type Bild = Ansicht | { karte: CitySlug };

export type PageContent = {
  path: string;
  /** `absoluteTitle`: Der Titel ist schon lang genug. Der Zusatz „| Saubermatik“ entfällt. */
  meta: { title: string; description: string; absoluteTitle?: true };
  /** Name im Seitenpfad. */
  crumb: string;
  h1: string;
  /**
   * Die kurze Antwort: höchstens drei Sätze, etwa 220 Zeichen. Der Name „Saubermatik“ steht im ersten Satz.
   * So passt der Seitenkopf aufs Handy, und eine KI-Suche kann den Text für sich allein zitieren.
   * Ratgeber beantworten hier die Frage der Überschrift. Dort sind es bis zu 350 Zeichen.
   */
  lead: Satz;
  bild?: Bild;
  /** Vier kurze Angaben unter dem Seitenkopf. */
  facts?: readonly Angabe[];
  /** Zwei bis vier echte Fotos als Band direkt unter dem Seitenkopf. Nur Fotos, die zur Seite passen. */
  fotos?: readonly PhotoId[];
  sections: readonly Abschnitt[];
  faq?: readonly FaqItem[];
  related?: { title?: string; items: readonly { href: string; title: string; line?: string }[] };
  /** `photo`: Foto im orangen Abschluss. Ohne Angabe steht dort das Foto von der Grünpflege. `false`: kein Foto, wenn es oben schon zu sehen ist. */
  cta: { title: string; text?: string; photo?: PhotoId | false };
  /** Kopf mit Anrufen, WhatsApp und Bewertungen. Für die Ortsseiten mit eigenem Text. */
  direkt?: true;
  /** Zeile mit den Google-Bewertungen unter den Knöpfen. Mit `direkt` steht sie immer dort. */
  bewertung?: true;
  /** Eigene Beschriftung für den Knopf zum Formular. */
  knopfText?: string;
  /** Tag der letzten inhaltlichen Änderung (JJJJ-MM-TT). Steht sichtbar auf der Seite und in der Sitemap. */
  updatedAt: string;
};

/** Seiten zu einer Leistung oder Branche. Die Vorlage hängt die Liste der Orte an, siehe content/gebiet.ts. */
type MitOrten = PageContent & {
  /** Bezeichnung der Leistung in den strukturierten Daten. */
  serviceType: string;
  /** Überschrift der Ortsliste, als Frage. */
  wo: string;
};

export type ServiceContent = MitOrten & { slug: ServiceSlug };

export type AudienceContent = MitOrten & { slug: string };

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
