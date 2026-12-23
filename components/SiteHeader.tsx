import Link from "next/link";
import { SaubermatikLogo } from "@/components/SaubermatikLogo";
import { SiteHeaderNav } from "@/components/SiteHeaderNav";
import { getBusinessPhone } from "@/lib/phone";
import "./site-header.css";

export function SiteHeader() {
  const phone = getBusinessPhone();
  return (
    <header className="kopf">
      <div className="wrap kopf__zeile">
        <Link href="/" className="kopf__logo" aria-label="Saubermatik, zur Startseite">
          <SaubermatikLogo />
        </Link>
        <SiteHeaderNav phone={phone} />
      </div>
    </header>
  );
}
