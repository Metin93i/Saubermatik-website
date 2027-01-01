import { Bild } from "@/components/ui/Bild";
import { Button } from "@/components/ui/Button";
import { REQUEST_HREF, REQUEST_LABEL } from "@/lib/config/navigation";
import { PHOTOS, type PhotoId } from "@/lib/config/photos";
import { SITE_HOURS } from "@/lib/config/site";
import { getBusinessPhone } from "@/lib/phone";

/** Welcher Ausschnitt im breiten Feld zu sehen ist. Ohne Eintrag die Mitte. */
const AUSSCHNITT: Partial<Record<PhotoId, string>> = {
  gruenpflege: "50% 45%",
  glasfassade: "50% 100%",
  raffstoreEinsatz: "50% 22%",
};

/** Letzter Abschnitt jeder Seite: eine Frage, zwei Wege, ein echtes Foto. Die Kante zwischen Orange und Foto ist die des Abziehers. */
export function Abschluss({
  title = "Sollen wir uns Ihr Objekt ansehen?",
  text = "Besichtigung und Angebot sind kostenlos und unverbindlich.",
  href = REQUEST_HREF,
  photo = "gruenpflege",
}: {
  title?: string;
  text?: string;
  href?: string;
  /** `false`: nur die orange Fläche, zum Beispiel auf Seiten, die dasselbe Foto oben zeigen. */
  photo?: PhotoId | false;
}) {
  const phone = getBusinessPhone();
  return (
    <section className="abschluss" data-foto={photo ? "ja" : "nein"} aria-labelledby="abschluss">
      <div className="abschluss__text">
        <h2 id="abschluss" className="type-gross max-w-[11em]">
          {title}
        </h2>
        <p className="type-lead mt-5 max-w-[34rem]">{text}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Button href={href} variant="tinte" className="w-full sm:w-auto">
            {REQUEST_LABEL}
          </Button>
          <p>
            <a href={phone.telHref} className="text-2xl font-bold tabular-nums underline decoration-2 underline-offset-4 hover:decoration-4">
              {phone.display}
            </a>
            <br />
            {SITE_HOURS.text}
          </p>
        </div>
      </div>
      {photo ? (
        <div className="abschluss__foto">
          <Bild src={PHOTOS[photo].src} alt={PHOTOS[photo].alt} sizes="(min-width: 64rem) 45vw, 100vw" style={{ objectPosition: AUSSCHNITT[photo] }} />
        </div>
      ) : null}
    </section>
  );
}
