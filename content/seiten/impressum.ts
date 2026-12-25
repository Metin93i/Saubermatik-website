import type { Abschnitt } from "@/content/types";
import { SITE_EMAIL, SITE_LEGAL_NAME, SITE_NAME, SITE_OFFICE, SITE_OWNER } from "@/lib/config/site";
import { getBusinessPhone } from "@/lib/phone";

const phone = getBusinessPhone();
const anschrift = `${SITE_OFFICE.streetAddress}, ${SITE_OFFICE.postalCode} ${SITE_OFFICE.locality}`;

export const IMPRESSUM = {
  path: "/impressum",
  meta: {
    title: "Impressum",
    description: `Impressum von ${SITE_LEGAL_NAME}, Inhaber ${SITE_OWNER}, ${anschrift}. Angaben gemäß § 5 DDG.`,
  },
  crumb: "Impressum",
  h1: "Impressum",
  updatedAt: "2026-12-23",
} as const;

export const IMPRESSUM_ABSCHNITTE: readonly Abschnitt[] = [
  {
    id: "anbieter",
    title: "Angaben gemäß § 5 DDG",
    blocks: [
      {
        kind: "angaben",
        items: [
          { term: "Unternehmen", text: SITE_LEGAL_NAME },
          { term: "Inhaber", text: SITE_OWNER },
          { term: "Anschrift", text: `${anschrift}, ${SITE_OFFICE.country}` },
          { term: "Telefon", text: `[${phone.display}](${phone.telHref})` },
          { term: "E-Mail", text: `[${SITE_EMAIL}](mailto:${SITE_EMAIL})` },
        ],
      },
    ],
  },
  {
    id: "umsatzsteuer",
    title: "Umsatzsteuer",
    blocks: [{ kind: "text", text: "Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: DE366416089" }],
  },
  {
    id: "kammer",
    title: "Handwerkskammer",
    blocks: [{ kind: "text", text: "Mitglied der Handwerkskammer Reutlingen." }],
  },
  {
    id: "name",
    title: "Unser Name",
    blocks: [
      {
        kind: "text",
        text: `„${SITE_NAME}“ ist die Geschäftsbezeichnung des Unternehmens ${SITE_LEGAL_NAME}, Inhaber ${SITE_OWNER}.`,
      },
    ],
  },
  {
    id: "verantwortlich",
    title: "Verantwortlich für den Inhalt",
    blocks: [{ kind: "text", text: `Verantwortlich nach § 18 Abs. 2 MStV: ${SITE_OWNER}, ${anschrift}` }],
  },
  {
    id: "streitbeilegung",
    title: "Verbraucherstreitbeilegung",
    blocks: [
      {
        kind: "text",
        text: "Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      },
    ],
  },
];
