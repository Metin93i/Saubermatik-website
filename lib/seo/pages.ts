import { AUDIENCE_CONTENT } from "@/content/branchen";
import { SERVICE_CONTENT } from "@/content/leistungen";
import { CITY_CONTENT } from "@/content/orte";
import { GUIDES } from "@/content/ratgeber";
import { ARBEITSWEISE } from "@/content/seiten/arbeitsweise";
import { BRANCHEN } from "@/content/seiten/branchen";
import { DATENSCHUTZ } from "@/content/seiten/datenschutz";
import { EINSATZGEBIET } from "@/content/seiten/einsatzgebiet";
import { IMPRESSUM } from "@/content/seiten/impressum";
import { KARRIERE } from "@/content/seiten/karriere";
import { KONTAKT } from "@/content/seiten/kontakt";
import { LEISTUNGEN } from "@/content/seiten/leistungen";
import { RATGEBER } from "@/content/seiten/ratgeber";
import { SECUREOPS } from "@/content/seiten/secureops";
import { UEBER_UNS } from "@/content/seiten/ueber-uns";
import { STARTSEITE_STAND } from "@/content/startseite";
import { AUDIENCES } from "@/lib/config/audiences";
import { RAEUMREGELN } from "@/content/orte/raeumregeln";
import { CITY_PAGES } from "@/lib/config/cities";
import { SERVICES } from "@/lib/config/services";

/** Eine Seite für Suchmaschinen und KI-Suchen: Adresse, Name, ein Satz und der Tag der letzten Änderung. */
export type Seite = { path: string; name: string; line: string; updatedAt: string };

const audienceLine = (path: string) => AUDIENCES.find((a) => a.href === path)?.line ?? "";

/**
 * Alle öffentlichen Seiten, sortiert nach Bereich. Quelle für Sitemap und llms.txt.
 * Leistungen, Branchen, Orte und Ratgeber kommen aus den Inhalten. Neue Seiten erscheinen hier von selbst.
 */
export const SEITEN = {
  start: [{ path: "/", name: "Startseite", line: "Überblick über den Betrieb und die Leistungen.", updatedAt: STARTSEITE_STAND }],
  leistungen: [
    { path: LEISTUNGEN.path, name: "Alle Leistungen", line: "Zehn Leistungen im Überblick.", updatedAt: LEISTUNGEN.updatedAt },
    ...SERVICES.map((s) => ({
      path: SERVICE_CONTENT[s.slug].path,
      name: s.title,
      line: `${s.line}.`,
      updatedAt: SERVICE_CONTENT[s.slug].updatedAt,
    })),
  ],
  branchen: [
    { path: BRANCHEN.path, name: "Für wen", line: "Für wen wir arbeiten.", updatedAt: BRANCHEN.updatedAt },
    ...AUDIENCE_CONTENT.map((a) => ({ path: a.path, name: a.crumb, line: audienceLine(a.path), updatedAt: a.updatedAt })),
  ],
  einsatzgebiet: [
    { path: EINSATZGEBIET.path, name: "Einsatzgebiet", line: "Was wir wo übernehmen, regelmäßig oder als einzelnen Auftrag.", updatedAt: EINSATZGEBIET.updatedAt },
    ...CITY_PAGES.map((c) => ({
      path: CITY_CONTENT[c.slug].path,
      name: CITY_CONTENT[c.slug].h1,
      line: c.slug in RAEUMREGELN ? `Unsere Leistungen in ${c.name} und Regeln der Stadt, zum Beispiel zum Räumen und Streuen.` : `Unsere Leistungen in ${c.name}.`,
      updatedAt: CITY_CONTENT[c.slug].updatedAt,
    })),
  ],
  ratgeber: [
    { path: RATGEBER.path, name: "Ratgeber", line: "Alle Artikel im Überblick.", updatedAt: RATGEBER.updatedAt },
    ...GUIDES.map((g) => ({ path: g.path, name: g.h1, line: g.line, updatedAt: g.updatedAt })),
  ],
  unternehmen: [
    { path: UEBER_UNS.path, name: "Über uns", line: "Wer wir sind und wie wir mit Kunden umgehen.", updatedAt: UEBER_UNS.updatedAt },
    { path: ARBEITSWEISE.path, name: "So arbeiten wir", line: "Vom ersten Gespräch bis zur Kontrolle.", updatedAt: ARBEITSWEISE.updatedAt },
    { path: SECUREOPS.path, name: "Kundenportal SecureOps", line: "Melden per QR-Code und Meldungen mit Status.", updatedAt: SECUREOPS.updatedAt },
    { path: KONTAKT.path, name: "Kontakt", line: "Angebot anfragen, anrufen oder per WhatsApp schreiben.", updatedAt: KONTAKT.updatedAt },
    { path: KARRIERE.path, name: "Karriere", line: "Bewerbung ohne Lebenslauf.", updatedAt: KARRIERE.updatedAt },
  ],
  recht: [
    { path: IMPRESSUM.path, name: "Impressum", line: "Angaben zum Betrieb.", updatedAt: IMPRESSUM.updatedAt },
    { path: DATENSCHUTZ.path, name: "Datenschutz", line: "Welche Daten wir verarbeiten.", updatedAt: DATENSCHUTZ.updatedAt },
  ],
} satisfies Record<string, readonly Seite[]>;

export const ALLE_SEITEN: readonly Seite[] = Object.values(SEITEN).flat();
