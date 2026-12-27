import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Anfrageformular } from "@/components/anfrage/Anfrageformular";
import { Rueckruf } from "@/components/anfrage/Rueckruf";
import { Fragen } from "@/components/ui/Fragen";
import { Gebietskarte } from "@/components/ui/Gebietskarte";
import { Schritte } from "@/components/ui/Schritte";
import { Seitenpfad } from "@/components/ui/Seitenpfad";
import { KONTAKT, KONTAKT_FAQ, NACH_DER_ANFRAGE } from "@/content/seiten/kontakt";
import { whatsappSatz } from "@/lib/config/navigation";
import { SITE_HOURS, SITE_NAME, SITE_OFFICE } from "@/lib/config/site";
import { getBusinessPhone, whatsappHref } from "@/lib/phone";
import { breadcrumbNode, faqNode } from "@/lib/seo/jsonld";
import { contentMeta } from "@/lib/seo/meta";

export const metadata: Metadata = contentMeta(KONTAKT);

const CRUMBS = [
  { name: "Startseite", path: "/" },
  { name: KONTAKT.crumb, path: KONTAKT.path },
];

const ADRESSE = `${SITE_OFFICE.streetAddress}, ${SITE_OFFICE.postalCode} ${SITE_OFFICE.locality}`;
const ROUTE = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADRESSE)}`;

export default function KontaktPage() {
  const phone = getBusinessPhone();
  return (
    <div className="inhaltsseite">
      <div className="kontakt">
        <header className="kontakt__text">
          <Seitenpfad items={CRUMBS} />
          <h1>{KONTAKT.h1}</h1>
          <p className="type-lead mt-5 max-w-[34rem]">{KONTAKT.lead}</p>
          <dl className="kontakt__wege">
            <div>
              <dt>Telefon</dt>
              <dd>
                <a href={phone.telHref} className="link tabular-nums">
                  {phone.display}
                </a>
                <span className="kontakt__zeit">{SITE_HOURS.text}</span>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a href={whatsappHref(whatsappSatz())} target="_blank" rel="noopener noreferrer" className="link">
                  <span className="max-lg:hidden">Nachricht schreiben</span>
                  <span className="lg:hidden">WhatsApp</span>
                </a>
              </dd>
            </div>
            <div>
              <dt>Rückruf</dt>
              <dd>
                <a href="#rueckruf" className="link">
                  Wir rufen Sie an
                </a>
              </dd>
            </div>
            <div className="kontakt__erreichbar">
              <dt>Erreichbar</dt>
              <dd>{SITE_HOURS.text}</dd>
            </div>
          </dl>
        </header>
        <div className="kontakt__form">
          <Anfrageformular />
        </div>
      </div>

      <section className="abschnitt" aria-labelledby="danach">
        <div className="wrap">
          <h2 id="danach" className="mb-9 lg:mb-14">
            Was nach der Anfrage passiert
          </h2>
          <Schritte items={NACH_DER_ANFRAGE} breit />
        </div>
      </section>

      <section className="abschnitt bg-weiss" aria-labelledby="rueckruf">
        <div className="wrap grid gap-x-6 gap-y-7 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:pr-10">
            <h2 id="rueckruf">Lieber sprechen? Wir rufen zurück</h2>
            <p className="mt-4 max-w-[30rem]">In der Regel innerhalb eines Werktags. Sie sprechen direkt mit dem Inhaber. Erreichbar sind wir {SITE_HOURS.text}.</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Rueckruf />
          </div>
        </div>
      </section>

      <section className="gebiet" aria-labelledby="adresse">
        <div className="gebiet__text">
          <h2 id="adresse">Hier sitzen wir</h2>
          <address className="mt-6 not-italic">
            <b className="font-semibold">{SITE_NAME}</b>
            <br />
            {SITE_OFFICE.streetAddress}
            <br />
            {SITE_OFFICE.postalCode} {SITE_OFFICE.locality}
          </address>
          <p className="mt-6 max-w-[30rem]">Zur Besichtigung kommen wir zu Ihnen. Wenn Sie zu uns kommen möchten, vereinbaren Sie bitte vorher einen Termin.</p>
          <p className="mt-6">
            <a href={ROUTE} target="_blank" rel="noopener noreferrer" className="link font-semibold">
              Route in Google Maps öffnen
            </a>
          </p>
        </div>
        <div className="gebiet__karte gebiet__karte--nah">
          <Gebietskarte highlight="messstetten" nah />
        </div>
      </section>

      <Fragen items={KONTAKT_FAQ} weiss />
      <JsonLd nodes={[breadcrumbNode(CRUMBS), faqNode(KONTAKT_FAQ)]} />
    </div>
  );
}
