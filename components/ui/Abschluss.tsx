import { Button } from "@/components/ui/Button";
import { REQUEST_HREF, REQUEST_LABEL } from "@/lib/config/navigation";
import { SITE_HOURS } from "@/lib/config/site";
import { getBusinessPhone } from "@/lib/phone";

/** Letzter Abschnitt jeder Seite: eine Frage, zwei Wege. Die orange Fläche zieht sich wie mit dem Abzieher auf. */
export function Abschluss({
  title = "Sollen wir uns Ihr Objekt ansehen?",
  text = "Besichtigung und Angebot sind kostenlos und unverbindlich.",
  href = REQUEST_HREF,
}: {
  title?: string;
  text?: string;
  href?: string;
}) {
  const phone = getBusinessPhone();
  return (
    <section className="abschluss" aria-labelledby="abschluss">
      <div className="wrap grid items-end gap-x-6 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <h2 id="abschluss" className="type-gross max-w-[11em]">
            {title}
          </h2>
          <p className="type-lead mt-5">{text}</p>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <Button href={href} variant="tinte" className="w-full sm:w-auto">
            {REQUEST_LABEL}
          </Button>
          <p className="mt-6">
            <a href={phone.telHref} className="text-2xl font-bold tabular-nums underline decoration-2 underline-offset-4 hover:decoration-4">
              {phone.display}
            </a>
            <br />
            {SITE_HOURS.text}
          </p>
        </div>
      </div>
    </section>
  );
}
