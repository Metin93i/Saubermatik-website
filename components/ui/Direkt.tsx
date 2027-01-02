import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BEWERTUNGEN, SITE_GOOGLE, SITE_HOURS } from "@/lib/config/site";
import { formatDate } from "@/lib/content/plain";
import { getBusinessPhone, whatsappHref } from "@/lib/phone";

/** Zahl und Stand kommen aus lib/config/site.ts. Jeder kann sie im Google-Profil nachprüfen. */
export function Bewertungszeile({ className = "" }: { className?: string }) {
  return (
    <p className={`type-klein text-grau ${className}`}>
      <a href={SITE_GOOGLE} target="_blank" rel="noopener noreferrer" className="link">
        {BEWERTUNGEN.anzahl} Bewertungen bei Google
      </a>
      , alle mit 5 Sternen (Stand: {formatDate(BEWERTUNGEN.stand)})
    </p>
  );
}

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
      <Bewertungszeile />
    </div>
  );
}

/** Links neben den Fragen: Wer seine Frage nicht findet, kann gleich anrufen. */
export function Direktfrage() {
  const phone = getBusinessPhone();
  return (
    <div className="direktfrage">
      <p>Ihre Frage ist nicht dabei? Rufen Sie an.</p>
      <p>
        <a href={phone.telHref} className="direktfrage__nummer">
          {phone.display}
        </a>
      </p>
      <p className="type-klein">{SITE_HOURS.text}</p>
    </div>
  );
}
