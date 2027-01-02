import Link from "next/link";
import { SaubermatikLogo } from "@/components/SaubermatikLogo";
import { CITY_PAGES } from "@/lib/config/cities";
import { LEGAL_NAV, MAIN_NAV, SECOND_NAV, whatsappSatz } from "@/lib/config/navigation";
import { SERVICES } from "@/lib/config/services";
import { SITE_CLAIM, SITE_HOURS, SITE_INSTAGRAM, SITE_LEGAL_NAME, SITE_NAME, SITE_OFFICE } from "@/lib/config/site";
import { getBusinessPhone, whatsappHref } from "@/lib/phone";

const LINK = "inline-block py-1 underline-offset-4 decoration-[1.5px] hover:underline";

export function SiteFooter() {
  const phone = getBusinessPhone();
  return (
    <footer className="auf-dunkel bg-kohle text-kohle-text max-md:pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-12 lg:py-20">
        <div className="col-span-2 lg:col-span-4">
          <SaubermatikLogo tone="hell" className="h-10 w-auto" />
          <p className="mt-5 text-weiss">{SITE_CLAIM}</p>
          <address className="mt-6 not-italic leading-relaxed">
            {SITE_LEGAL_NAME}
            <br />
            {SITE_OFFICE.streetAddress}
            <br />
            {SITE_OFFICE.postalCode} {SITE_OFFICE.locality}
          </address>
          <p className="mt-6">
            <a href={phone.telHref} className="inline-flex min-h-11 items-center text-xl font-bold tabular-nums text-weiss underline-offset-4 hover:underline">
              {phone.display}
            </a>
            <br />
            {SITE_HOURS.text}
          </p>
          <p className="mt-2">
            <a href={whatsappHref(whatsappSatz())} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-weiss underline decoration-[1.5px] underline-offset-4">
              WhatsApp schreiben
            </a>
            <br />
            <a href={SITE_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-weiss underline decoration-[1.5px] underline-offset-4">
              Instagram
            </a>
          </p>
        </div>
        <nav aria-label="Leistungen" className="max-lg:col-span-2 lg:col-span-3 lg:col-start-6">
          <h2 className="mb-3 font-sans text-base font-bold tracking-normal text-weiss">Leistungen</h2>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/leistungen/${s.slug}`} prefetch={false} className={LINK}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Einsatzgebiet" className="max-[16.5rem]:col-span-2 lg:col-span-2">
          <h2 className="mb-3 font-sans text-base font-bold tracking-normal text-weiss">Einsatzgebiet</h2>
          <ul>
            {CITY_PAGES.map((c) => (
              <li key={c.slug}>
                <Link href={`/standorte/${c.slug}`} prefetch={false} className={LINK}>
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/standorte" prefetch={false} className={LINK}>
                Alle Orte
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Unternehmen" className="max-[16.5rem]:col-span-2 lg:col-span-2">
          <h2 className="mb-3 font-sans text-base font-bold tracking-normal text-weiss">Saubermatik</h2>
          <ul>
            {[...MAIN_NAV.filter((n) => n.href !== "/standorte"), ...SECOND_NAV].map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={false} className={LINK}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap">
        <div className="type-klein flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-weiss/20 py-6">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} prefetch={false} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
