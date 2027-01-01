import Link from "next/link";
import { Startfilm } from "@/components/home/Startfilm";
import { Button } from "@/components/ui/Button";
import { Bewertungszeile } from "@/components/ui/Direkt";
import { REQUEST_HREF, whatsappSatz } from "@/lib/config/navigation";
import { getBusinessPhone, whatsappHref } from "@/lib/phone";

/** Kopf der Startseite: erst die Kamerafahrt mit Titel und Knöpfen darauf, danach beginnt die Seite. */
export function Startbereich() {
  const phone = getBusinessPhone();
  return (
    <>
      <Startfilm>
        <div>
          <p className="fahrt__ort">Aus Meßstetten für den Zollernalbkreis und Rottweil</p>
          <h1 id="start-titel" className="fahrt__h1">
            Büro, Fenster und Treppenhaus reinigen lassen.
          </h1>
        </div>
        <div>
          <p className="fahrt__satz">Für Firmen, Praxen, Hausverwaltungen und Privatleute. Besichtigung und Angebot sind kostenlos.</p>
          <div className="fahrt__knoepfe">
            <Button href={phone.telHref}>Jetzt anrufen</Button>
            <Button href={whatsappHref(whatsappSatz())} variant="linie-hell">
              Foto per WhatsApp
            </Button>
          </div>
        </div>
      </Startfilm>
      {/* Anrufen und WhatsApp stehen schon im Film. Hier folgen nur der dritte Weg und die Bewertungen. */}
      <div id="nach-film" className="wrap start__text">
        <p className="type-lead max-w-[36rem]">
          Saubermatik Reinigungsservice reinigt im Zollernalbkreis und in Rottweil, regelmäßig nach festem Plan oder einmalig, wenn es
          gebraucht wird.
        </p>
        <div>
          <Link href={REQUEST_HREF} className="link inline-flex min-h-11 items-center font-semibold">
            Lieber kurz schreiben
          </Link>
          <Bewertungszeile />
        </div>
      </div>
    </>
  );
}
