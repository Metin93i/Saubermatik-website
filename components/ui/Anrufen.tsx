import { Button } from "@/components/ui/Button";
import { getBusinessPhone } from "@/lib/phone";

/**
 * Zweiter Knopf neben „Angebot anfragen“. Auf dem Tablet und im halben Fenster steht die Nummer dabei:
 * Viele dieser Geräte können nicht telefonieren, und im Kopf der Seite steht die Nummer erst ab 1200 Pixeln.
 */
export function Anrufen() {
  const phone = getBusinessPhone();
  return (
    <Button href={phone.telHref} variant="linie">
      <span>
        Anrufen<span className="max-md:hidden min-[75rem]:hidden">: {phone.display}</span>
      </span>
    </Button>
  );
}
