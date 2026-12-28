import Link from "next/link";
import type { ReactNode } from "react";
import { ObjektTour } from "@/components/home/ObjektTour";
import { Bild } from "@/components/ui/Bild";
import { Direktwege } from "@/components/ui/Direkt";
import { REQUEST_HREF, whatsappSatz } from "@/lib/config/navigation";
import { PHOTOS, type PhotoId } from "@/lib/config/photos";
import { getService, type ServiceSlug } from "@/lib/config/services";
import { SITE_OWNER } from "@/lib/config/site";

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
  return (
    <ObjektTour
      hero={
        <>
          <p className="type-klein mb-3 font-semibold text-grau">Aus Meßstetten für den Zollernalbkreis und Rottweil</p>
          <h1 className="tour__titel">
            Fenster, Raffstore und Büros reinigen lassen. <span className="tour__titel-ort">Im Zollernalbkreis und in Rottweil.</span>
          </h1>
          <p className="type-lead mt-5 max-w-[34rem]">
            Für Privatleute, Büros, Praxen und Hausverwaltungen. Inhaber {SITE_OWNER} arbeitet selbst mit. Besichtigung und Angebot sind kostenlos.
          </p>
          <Direktwege formular={REQUEST_HREF} whatsapp={whatsappSatz()} className="mt-6" />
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
        <p>Wir räumen und streuen Wege und Zufahrten. Umfang, Zeiten und wann wir ausrücken, halten wir vorher schriftlich fest.</p>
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
