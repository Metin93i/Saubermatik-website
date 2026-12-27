import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BEWERTUNGEN, SITE_GOOGLE } from "@/lib/config/site";
import { formatDate } from "@/lib/content/plain";
import { getBusinessPhone, whatsappHref } from "@/lib/phone";

/** Kopf der Startseite und der Ortsseiten: erst anrufen, dann Foto schicken, dann schreiben. */
export function Direktwege({ formular, whatsapp, className = "" }: { formular: string; whatsapp: string; className?: string }) {
  const phone = getBusinessPhone();
  return (
    <div className={className}>
      <div data-kopfknoepfe className="flex flex-wrap gap-3">
        <Button href={phone.telHref}>Jetzt anrufen: {phone.display}</Button>
        <Button href={whatsappHref(whatsapp)} variant="linie">
          Foto per WhatsApp schicken
        </Button>
      </div>
      <p className="mt-2">
        <Link href={formular} className="link inline-flex min-h-11 items-center font-semibold">
          Oder kurz schreiben
        </Link>
      </p>
      <p className="type-klein text-grau">
        <a href={SITE_GOOGLE} target="_blank" rel="noopener noreferrer" className="link">
          {BEWERTUNGEN.anzahl} Bewertungen bei Google
        </a>
        , alle mit 5 Sternen (Stand: {formatDate(BEWERTUNGEN.stand)})
      </p>
    </div>
  );
}
