import { CITIES } from "@/lib/config/cities";
import { SITE_HOURS, SITE_LEGAL_NAME, SITE_NAME, SITE_OFFICE, SITE_GOOGLE, SITE_INSTAGRAM } from "@/lib/config/site";
import { getBusinessPhone } from "@/lib/phone";
import { plainText } from "@/lib/content/plain";
import { getSiteOrigin } from "@/lib/seo/site-origin";

/**
 * Strukturierte Daten. Regel: nur, was auf der Seite sichtbar und wahr ist.
 * Es gibt genau einen Betrieb mit einer Adresse. Orte im Einsatzgebiet stehen in `areaServed`,
 * nie als eigener Betrieb.
 */
export type JsonLdNode = Record<string, unknown>;

export const orgId = () => `${getSiteOrigin()}/#organization`;
const websiteId = () => `${getSiteOrigin()}/#website`;
const staedte = (orte: readonly { name: string }[]) => orte.map((o) => ({ "@type": "City", name: o.name }));
export const absoluteUrl = (path: string) => `${getSiteOrigin()}${path === "/" ? "/" : path}`;

export function organizationNode(): JsonLdNode {
  const origin = getSiteOrigin();
  return {
    "@type": "LocalBusiness",
    "@id": orgId(),
    // Derselbe Name wie im Google-Profil.
    name: SITE_LEGAL_NAME,
    alternateName: SITE_NAME,
    legalName: SITE_LEGAL_NAME,
    url: `${origin}/`,
    telephone: getBusinessPhone().e164,
    logo: `${origin}/logo.png`,
    image: [`${origin}/images/einsatz-glasfassade-hoehe.jpg`, `${origin}/images/einsatz-gruenanlagenpflege.jpg`],
    description:
      "Reinigungsfirma für Privathaushalte und Firmen aus Meßstetten auf der Schwäbischen Alb: Unterhaltsreinigung, Büroreinigung, Treppenhausreinigung, Fensterreinigung, Grund- und Bauendreinigung, Raffstore- und Fassadenreinigung, Hausmeisterservice, Grünpflege und Entrümpelung.",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_OFFICE.streetAddress,
      postalCode: SITE_OFFICE.postalCode,
      addressLocality: SITE_OFFICE.locality,
      addressRegion: SITE_OFFICE.region,
      addressCountry: "DE",
    },
    areaServed: staedte(CITIES),
    hasMap: SITE_GOOGLE,
    sameAs: [SITE_INSTAGRAM, SITE_GOOGLE],
    // Die Zeiten gelten fürs Telefon. Öffnungszeiten eines Ladens gibt es nicht.
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: getBusinessPhone().e164,
      availableLanguage: "de",
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: SITE_HOURS.days,
        opens: SITE_HOURS.opens,
        closes: SITE_HOURS.closes,
      },
    },
  };
}

export function websiteNode(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    name: SITE_NAME,
    alternateName: "Saubermatik",
    url: `${getSiteOrigin()}/`,
    inLanguage: "de-DE",
    publisher: { "@id": orgId() },
  };
}

export type Crumb = { name: string; path: string };

/** Nur zusammen mit dem sichtbaren Seitenpfad verwenden. */
export function breadcrumbNode(items: readonly Crumb[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceNode(input: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  /** Wo es diese Leistung gibt. Muss zur Tabelle auf /standorte passen. */
  orte: readonly { name: string }[];
}): JsonLdNode {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(input.path)}#leistung`,
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url: absoluteUrl(input.path),
    provider: { "@id": orgId() },
    areaServed: staedte(input.orte),
  };
}

/** Für Ratgeber. Das Datum steht sichtbar auf der Seite, das Bild ist das aus dem Seitenkopf. */
export function articleNode(input: { headline: string; description: string; path: string; image: string; updatedAt: string }): JsonLdNode {
  return {
    "@type": "Article",
    "@id": `${absoluteUrl(input.path)}#artikel`,
    headline: input.headline,
    description: input.description,
    url: absoluteUrl(input.path),
    image: absoluteUrl(input.image),
    dateModified: input.updatedAt,
    inLanguage: "de-DE",
    author: { "@id": orgId() },
    publisher: { "@id": orgId() },
  };
}

export type FaqItem = { question: string; answer: string };

/** Nur für Fragen, die auf derselben Seite sichtbar stehen. */
export function faqNode(items: readonly FaqItem[]): JsonLdNode {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: plainText(item.answer) },
    })),
  };
}
