import { PROJECT_CITIES } from "@/lib/config/cities";
import { SITE_HOURS, SITE_LEGAL_NAME, SITE_NAME, SITE_OFFICE } from "@/lib/config/site";
import { getBusinessPhone } from "@/lib/phone";
import { absoluteUrl } from "@/lib/seo/jsonld";
import { SEITEN, type Seite } from "@/lib/seo/pages";

export const dynamic = "force-static";

const liste = (seiten: readonly Seite[]) => seiten.map((s) => `- [${s.name}](${absoluteUrl(s.path)}): ${s.line}`).join("\n");

/**
 * Kurzfassung der Website als Text (Format: llmstxt.org).
 * Hier stehen nur Tatsachen, die auch auf den Seiten stehen. Keine Anweisungen an KI-Systeme.
 */
export function GET() {
  const projektOrte = PROJECT_CITIES.map((c) => c.name);
  const text = `# ${SITE_NAME}

> Inhabergeführte Reinigungsfirma für Privathaushalte und Firmen aus ${SITE_OFFICE.locality} im Zollernalbkreis (${SITE_OFFICE.region}). Regelmäßige Reinigung rund um ${SITE_OFFICE.locality}, von Rottweil und Tuttlingen bis Tübingen und Sigmaringen. Größere Aufträge wie Glas, Raffstores und Fassaden auch in ${projektOrte.slice(0, -1).join(", ")} und ${projektOrte.at(-1)}.

- Name: ${SITE_NAME}
- Rechtlicher Name: ${SITE_LEGAL_NAME}
- Anschrift: ${SITE_OFFICE.streetAddress}, ${SITE_OFFICE.postalCode} ${SITE_OFFICE.locality}, ${SITE_OFFICE.country}
- Telefon und WhatsApp: ${getBusinessPhone().display}
- Erreichbar: ${SITE_HOURS.text.replaceAll("\u00a0", " ")}
- Preis: schriftliches, unverbindliches Angebot nach kostenloser Besichtigung. Es gibt keine öffentliche Preisliste.
- Der einzige Standort ist ${SITE_OFFICE.locality}. Es gibt keine Niederlassungen in anderen Städten und keinen Notdienst.
- SecureOps ist das Kundenportal von Saubermatik. Es gehört zur Reinigungsleistung und ist keine Software zum Kauf.

## Leistungen

${liste(SEITEN.leistungen)}

## Für wen

${liste(SEITEN.branchen)}

## Einsatzgebiet

${liste(SEITEN.einsatzgebiet)}

## Ratgeber

${liste(SEITEN.ratgeber)}

## Unternehmen

${liste([...SEITEN.unternehmen, ...SEITEN.recht])}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
