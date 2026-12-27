"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { SaubermatikLogo } from "@/components/SaubermatikLogo";
import { merkeSeite } from "@/components/anfrage/herkunft";
import { Button } from "@/components/ui/Button";
import { MAIN_NAV, REQUEST_LABEL, SECOND_NAV, anfrageLink } from "@/lib/config/navigation";
import { SERVICE_GROUPS, servicesInGroup, type ServiceGroup } from "@/lib/config/services";
import { SITE_HOURS } from "@/lib/config/site";

const GROUPS = Object.keys(SERVICE_GROUPS) as ServiceGroup[];

/**
 * Damit öffnet und schließt der Browser das Menü selbst, auch bevor das Skript geladen ist oder ganz ohne Skript.
 * Ältere Browser kennen das nicht. Für sie gibt es zusätzlich `onClick`.
 */
const MENUE_ID = "menue";
const OEFFNE = { command: "show-modal", commandfor: MENUE_ID };
const SCHLIESSE = { command: "close", commandfor: MENUE_ID };

type Props = { phone: { display: string; telHref: string } };

/**
 * Menü. Alle Links stehen schon im HTML vom Server, auch die eingeklappten.
 * Am großen Bildschirm klappt „Leistungen“ auf. Auf kleinen Bildschirmen öffnet ein Dialog.
 */
export function SiteHeaderNav({ phone }: Props) {
  const pathname = usePathname();
  const panelId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  /** Das Menü ist nur durch Zeigen offen. Der erste Klick auf den Pfeil lässt es dann offen. */
  const gezeigt = useRef(false);
  // Offen gilt nur für die Seite, auf der geöffnet wurde. So schließt das Menü beim Seitenwechsel von selbst.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  // Sonst ginge es wieder auf, sobald jemand mit der Zurück-Taste auf diese Seite kommt.
  if (openOn && !open) setOpenOn(null);

  useEffect(() => {
    dialog.current?.close();
    merkeSeite(pathname);
  }, [pathname]);

  // Passt nach dem Drehen eines Tablets das große Menü in den Kopf, ist der Dialog überflüssig.
  useEffect(() => {
    const breit = window.matchMedia("(min-width: 64rem)");
    const schliesse = () => dialog.current?.close();
    breit.addEventListener("change", schliesse);
    return () => breit.removeEventListener("change", schliesse);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      if (area.current?.contains(document.activeElement)) toggle.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!area.current?.contains(e.target as Node)) setOpenOn(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Mit der Maus reicht Zeigen. Kurz warten, damit es beim Vorbeifahren nicht zuckt.
  const hover = (next: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => {
        if (next && !open) gezeigt.current = true;
        setOpenOn(next ? pathname : null);
      },
      next ? 90 : 220,
    );
  };

  function klickAufPfeil(e: React.MouseEvent) {
    window.clearTimeout(timer.current);
    // Bei der Tastatur ist `detail` 0. Dort schaltet jeder Druck um.
    const bleibt = gezeigt.current && e.detail > 0;
    setOpenOn(open && !bleibt ? null : pathname);
    gezeigt.current = false;
  }

  const isCurrent = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <>
      <nav className="kopf__nav" aria-label="Hauptmenü">
        <ul className="kopf__liste">
          <li>
            <div
              ref={area}
              className="kopf__auf"
              onPointerEnter={hover(true)}
              onPointerLeave={hover(false)}
              onBlur={(e) => {
                if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpenOn(null);
              }}
            >
              <Link href="/leistungen" className="kopf__link" aria-current={isCurrent("/leistungen")}>
                Leistungen
              </Link>
              <button
                ref={toggle}
                type="button"
                className="kopf__pfeil"
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={open ? "Leistungen einklappen" : "Leistungen aufklappen"}
                onClick={klickAufPfeil}
              />
              <div id={panelId} className="kopf__feld" data-open={open}>
                <div className="wrap kopf__gruppen">
                  {GROUPS.map((group) => (
                    <div key={group}>
                      <p className="kopf__gruppe">{SERVICE_GROUPS[group]}</p>
                      <ul>
                        {servicesInGroup(group).map((s) => (
                          <li key={s.slug}>
                            <Link href={`/leistungen/${s.slug}`} className="kopf__leistung" aria-current={isCurrent(`/leistungen/${s.slug}`)}>
                              <span className="link">{s.title}</span>
                              <span className="kopf__zusatz">{s.line}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </li>
          {MAIN_NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="kopf__link" aria-current={isCurrent(item.href)}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="kopf__aktion">
        <a href={phone.telHref} className="kopf__telefon">
          Anrufen: {phone.display}
        </a>
        {/* Auf der Kontaktseite steht das Formular schon da, auf der Dankeseite ist die Anfrage schon angekommen. */}
        {pathname.startsWith("/kontakt") ? null : (
          <Button href={anfrageLink(pathname)} small className="kopf__knopf">
            {REQUEST_LABEL}
          </Button>
        )}
        <button
          type="button"
          className="kopf__menue"
          aria-haspopup="dialog"
          onClick={() => {
            if (!dialog.current?.open) dialog.current?.showModal();
          }}
          {...OEFFNE}
        >
          <span aria-hidden className="kopf__striche" />
          Menü
        </button>
      </div>

      <dialog
        ref={dialog}
        id={MENUE_ID}
        className="menue"
        aria-label="Menü"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
          else if ((e.target as HTMLElement).closest("a")) e.currentTarget.close();
        }}
      >
        <div className="menue__blatt">
          <div className="menue__kopf">
            <SaubermatikLogo />
            <button type="button" className="kopf__menue kopf__menue--zu" onClick={() => dialog.current?.close()} {...SCHLIESSE}>
              <span aria-hidden className="kopf__kreuz" />
              Schließen
            </button>
          </div>
          <nav aria-label="Menü">
            <p className="menue__titel">
              <Link href="/leistungen">Leistungen</Link>
            </p>
            <ul className="menue__leistungen">
              {GROUPS.flatMap((group) =>
                servicesInGroup(group).map((s) => (
                  <li key={s.slug}>
                    <Link href={`/leistungen/${s.slug}`} aria-current={isCurrent(`/leistungen/${s.slug}`)}>
                      {s.title}
                    </Link>
                  </li>
                )),
              )}
            </ul>
            <ul className="menue__seiten">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={isCurrent(item.href)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="menue__zweite">
              {SECOND_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} aria-current={isCurrent(item.href)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="menue__zeit">
            {phone.display}
            <br />
            {SITE_HOURS.text}
          </p>
          <div className="menue__kontakt">
            <Button href={anfrageLink(pathname)}>{REQUEST_LABEL}</Button>
            <Button href={phone.telHref} variant="linie">
              Anrufen
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
