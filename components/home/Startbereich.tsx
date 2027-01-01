import { Startfilm } from "@/components/home/Startfilm";
import { Button } from "@/components/ui/Button";
import { Direktwege } from "@/components/ui/Direkt";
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
      <div id="nach-film" className="wrap start__text">
        <p className="type-lead max-w-[34rem]">
          Reinigung im Zollernalbkreis und in Rottweil. Für Firmen, Hausverwaltungen, Praxen und Privatleute. Regelmäßig oder einmalig.
          Besichtigung und Angebot sind kostenlos.
        </p>
        <Direktwege formular={REQUEST_HREF} whatsapp={whatsappSatz()} />
      </div>
    </>
  );
}
