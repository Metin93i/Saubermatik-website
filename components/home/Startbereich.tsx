import { Startfilm } from "@/components/home/Startfilm";
import { Direktwege } from "@/components/ui/Direkt";
import { REQUEST_HREF, whatsappSatz } from "@/lib/config/navigation";

/** Kopf der Startseite: großer Film, darunter Titel und die Wege zu uns. Alles scrollt normal mit. */
export function Startbereich() {
  return (
    <section className="start" aria-labelledby="start-titel">
      <Startfilm />
      <div className="wrap start__text">
        <div>
          <p className="type-klein mb-3 font-semibold text-grau">Aus Meßstetten für den Zollernalbkreis und Rottweil</p>
          <h1 id="start-titel" className="start__titel">
            Büro, Fenster und Treppenhaus reinigen lassen. <span className="start__ort">Im Zollernalbkreis und in Rottweil.</span>
          </h1>
        </div>
        <div>
          <p className="type-lead max-w-[34rem]">
            Für Firmen, Hausverwaltungen, Praxen und Privatleute. Regelmäßig oder einmalig. Besichtigung und Angebot sind kostenlos.
          </p>
          <Direktwege formular={REQUEST_HREF} whatsapp={whatsappSatz()} className="mt-6" />
        </div>
      </div>
    </section>
  );
}
