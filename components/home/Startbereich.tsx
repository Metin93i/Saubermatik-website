import Link from "next/link";
import type { ReactNode } from "react";
import { ObjektTour } from "@/components/home/ObjektTour";
import { Bild } from "@/components/ui/Bild";
import { Button } from "@/components/ui/Button";
import { REQUEST_HREF, REQUEST_LABEL } from "@/lib/config/navigation";
import { PHOTOS, type PhotoId } from "@/lib/config/photos";
import { getService, type ServiceSlug } from "@/lib/config/services";
import { getBusinessPhone } from "@/lib/phone";

function Kapitel({
  id,
  station,
  title,
  children,
  services = [],
  foto,
}: {
  id: string;
  station: number;
  title: string;
  children: ReactNode;
  services?: ServiceSlug[];
  /** Echtes Foto neben dem Modell. Der Ausschnitt steht in objekt-tour.css. */
  foto?: PhotoId;
}) {
  return (
    <section id={id} className="kapitel" data-station={station} aria-labelledby={`${id}-titel`}>
      <h2 id={`${id}-titel`}>{title}</h2>
      {children}
      {services.length > 0 ? (
        <ul className="zeilen linie-oben">
          {services.map((slug) => {
            const s = getService(slug);
            return (
              <li key={slug}>
                <Link href={`/leistungen/${slug}`}>
                  <span className="link">{s.title}</span>
                  <small>{s.line}</small>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : null}
      {foto ? (
        <div className="kapitel__foto" data-foto={foto}>
          <Bild src={PHOTOS[foto].src} alt={PHOTOS[foto].alt} sizes="(min-width: 64rem) 36rem, 100vw" />
        </div>
      ) : null}
    </section>
  );
}

/** Kopfbereich der Startseite und Rundgang durch alle Leistungen. */
export function Startbereich() {
  const phone = getBusinessPhone();
  return (
    <ObjektTour
      hero={
        <>
          <h1 className="type-gross tour__titel">
            Gebäudereinigung <br className="max-lg:hidden" />
            im Zollernalbkreis
          </h1>
          <p className="type-lead mt-5 max-w-[34rem] lg:mt-7">
            Innen, außen, Glas und Raffstore. Saubermatik kommt aus Meßstetten und kümmert sich um Ihr ganzes Objekt. Ihr fester
            Ansprechpartner ist der Inhaber persönlich.
          </p>
          <div data-kopfknoepfe className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Button href={REQUEST_HREF}>{REQUEST_LABEL}</Button>
            <Button href={phone.telHref} variant="linie">
              Anrufen
            </Button>
          </div>
          <p className="type-klein mt-4 text-grau">Besichtigung und Angebot sind kostenlos und unverbindlich.</p>
        </>
      }
    >
      <Kapitel
        id="glas"
        station={1}
        title="Glas, Raffstore und Fassade"
        services={["fenster-glasreinigung", "raffstore-lamellenreinigung", "fassadenreinigung"]}
        foto="glasfassade"
      >
        <p>
          Wir reinigen mit Reinwasser und Teleskopstangen. Viele Flächen erreichen wir so vom Boden aus. Raffstore und Lamellen sind unsere
          Spezialität.
        </p>
      </Kapitel>
      <Kapitel
        id="innen"
        station={2}
        title="Büro, Praxis und Treppenhaus"
        services={["unterhaltsreinigung", "treppenhausreinigung", "grundreinigung"]}
      >
        <p>Wir reinigen regelmäßig nach einem festen Plan. Den Plan legen wir bei der Besichtigung gemeinsam fest.</p>
      </Kapitel>
      <Kapitel
        id="aussen"
        station={3}
        title="Außenanlagen und Hausmeisterservice"
        services={["gruenanlagenpflege", "hausmeisterservice", "entruempelung"]}
        foto="gruenpflege"
      >
        <p>Wir mähen, schneiden und halten Wege sauber. Als Hausmeisterservice sehen wir regelmäßig nach Ihrem Objekt.</p>
      </Kapitel>
      <Kapitel id="winter" station={4} title="Winterdienst auf der Alb" services={["winterdienst"]}>
        <p>Wir räumen und streuen Wege und Zufahrten. Umfang, Zeiten und Auslösung halten wir vorher schriftlich fest.</p>
      </Kapitel>
      <Kapitel id="melden" station={5} title="Etwas fällt auf? Code scannen.">
        <p>
          Auf Wunsch hängt im Objekt ein Schild mit QR-Code. Wer etwas bemerkt, scannt den Code und schickt eine Meldung. Ohne App, ohne Anmeldung. Sie
          sehen, was offen und was erledigt ist.
        </p>
        <p>Das gehört zu SecureOps, unserem Kundenportal. Es ist Teil unserer Leistung.</p>
        <p>
          <Link href="/secureops" className="link font-semibold">
            So funktioniert SecureOps
          </Link>
        </p>
      </Kapitel>
    </ObjektTour>
  );
}
