import { SceneFrame } from "@/components/three/SceneFrame";
import { Direktwege } from "@/components/ui/Direkt";
import { REQUEST_HREF, whatsappSatz } from "@/lib/config/navigation";

/** Kopf der Startseite: Text und daneben das Modell. Beides scrollt ganz normal mit der Seite weg. */
export function Startbereich() {
  return (
    <section className="start" aria-labelledby="start-titel">
      <div className="start__text">
        <p className="type-klein mb-3 font-semibold text-grau">Aus Meßstetten für den Zollernalbkreis und Rottweil</p>
        <h1 id="start-titel" className="start__titel">
          Büro, Treppenhaus und Fenster reinigen lassen. <span className="start__ort">Im Zollernalbkreis und in Rottweil.</span>
        </h1>
        <p className="type-lead mt-5 max-w-[34rem]">
          Für Firmen, Hausverwaltungen, Praxen und Privatleute. Regelmäßig oder einmalig. Besichtigung und Angebot sind kostenlos.
        </p>
        <Direktwege formular={REQUEST_HREF} whatsapp={whatsappSatz()} className="mt-6" />
      </div>
      <div className="start__bild">
        <SceneFrame scene="objekt" priority parallax sizes="(min-width: 64rem) 55vw, 100vw" />
      </div>
    </section>
  );
}
