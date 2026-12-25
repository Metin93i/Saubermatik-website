import type { Angabe, Quelle } from "@/content/types";
import type { CitySlug } from "@/lib/config/cities";

/**
 * Räum- und Streupflicht auf Gehwegen. Eine Quelle für Ortsseiten und Ratgeber.
 * Recherchiert im Dezember 2026. Vor jedem Winter jede Quelle öffnen und die Angaben vergleichen.
 */
export const REGELN_STAND = "Dezember 2026";

export type Raeumregel = {
  ort: string;
  /** Bis wann der Gehweg frei sein muss. */
  werktags: string;
  sonntags: string;
  /** Bis zu dieser Uhrzeit muss man nachräumen. */
  ende: string;
  breite: string;
  streumittel: string;
  quelle: Quelle;
};

export const RAEUMREGELN = {
  albstadt: {
    ort: "Albstadt",
    werktags: "bis 7 Uhr",
    sonntags: "bis 9 Uhr",
    ende: "21 Uhr",
    breite: "In der Regel mindestens 1 Meter. Auch der Zugang vom Grundstück zur Fahrbahn muss 1 Meter breit frei sein. Gibt es auf keiner Straßenseite einen Gehweg, ist ein 1 Meter breiter Streifen am Fahrbahnrand zu räumen.",
    streumittel: "Splitt, Sand oder Granulat. Salz ist nur ausnahmsweise erlaubt, zum Beispiel an Gefällstrecken, auf Treppen oder bei Eisregen.",
    quelle: { href: "https://www.albstadt.de/sicherheit-ordnung/", title: "Stadt Albstadt: Sicherheit und Ordnung" },
  },
  balingen: {
    ort: "Balingen",
    werktags: "bis 7 Uhr",
    sonntags: "bis 9 Uhr",
    ende: "21 Uhr",
    breite: "Mindestens drei Viertel der Gehwegbreite. Ohne Gehweg und in verkehrsberuhigten Bereichen ein Streifen von 1,50 Metern.",
    streumittel: "Splitt, Sand oder Asche. Salz ist nur an besonders gefährlichen Stellen oder bei Blitzeis erlaubt.",
    quelle: {
      href: "https://www.balingen.de/leben-in-balingen/oeffentliche+einrichtungen/staedtischer+bauhof/winterdienst",
      title: "Stadt Balingen: Winterdienst",
    },
  },
  hechingen: {
    ort: "Hechingen",
    werktags: "bis 7 Uhr",
    sonntags: "bis 8 Uhr",
    ende: "21 Uhr",
    breite: "In der Regel mindestens 1,50 Meter. Gibt es auf keiner Straßenseite einen Gehweg, gilt die Pflicht für einen 2 Meter breiten Streifen am Fahrbahnrand.",
    streumittel: "Sand, Splitt oder Asche. Salz ist nur ausnahmsweise erlaubt: bei überfrierender Nässe, bei Eisregen oder auf steilen Gehwegen.",
    quelle: { href: "https://www.hechingen.de/ceasy/resource/?id=115", title: "Stadt Hechingen: Streupflichtsatzung" },
  },
  sigmaringen: {
    ort: "Sigmaringen",
    werktags: "bis 7 Uhr",
    sonntags: "bis 8 Uhr",
    ende: "20 Uhr",
    breite: "Gibt es auf keiner Straßenseite einen Gehweg, ist am Fahrbahnrand ein Streifen von 1,50 Metern zu räumen. Eine feste Breite für Gehwege nennt die Stadt auf ihrer Seite nicht.",
    streumittel: "Sand, Splitt oder Asche. Salz ist nur bei Eisregen ausnahmsweise erlaubt.",
    quelle: {
      href: "https://www.sigmaringen.de/de/Buerger-Rathaus/Was-erledige-ich-wo/Was-ist-Wo/Winterdienst.html",
      title: "Stadt Sigmaringen: Winterdienst",
    },
  },
  rottweil: {
    ort: "Rottweil",
    werktags: "bis 7 Uhr",
    sonntags: "bis 8 Uhr",
    ende: "20.30 Uhr",
    breite: "Drei Viertel der Gehwegbreite, in der Regel mindestens 1,20 Meter. In einigen Straßen der Innenstadt gilt mehr. Gibt es auf keiner Straßenseite einen Gehweg, ist ein 1 Meter breiter Streifen am Fahrbahnrand zu räumen.",
    streumittel: "Sand, Splitt, Asche oder Granulat. Salz ist nur bei Eisglätte erlaubt und nur, wenn dort keine Bäume oder Sträucher stehen.",
    quelle: { href: "https://www.rottweil.de/ceasy/modules/core/resources/main.php5?id=1225", title: "Stadt Rottweil: Streupflichtsatzung" },
  },
  tuttlingen: {
    ort: "Tuttlingen",
    werktags: "bis 7 Uhr",
    sonntags: "bis 8.30 Uhr",
    ende: "21 Uhr",
    breite: "Grundsätzlich 1 Meter.",
    streumittel: "Die Stadt empfiehlt Splitt, Sand oder Granulat. Salz soll nur an Gefällstrecken, auf Treppen und Rampen und bei Eisregen verwendet werden.",
    quelle: { href: "https://www.tuttlingen.de/de/Leben-in-Tuttlingen/Service/Winterdienst/Raeumpflicht", title: "Stadt Tuttlingen: Räumpflicht" },
  },
  tuebingen: {
    ort: "Tübingen",
    werktags: "bis 7 Uhr, samstags bis 8 Uhr",
    sonntags: "bis 9 Uhr",
    ende: "21 Uhr",
    breite: "In der Regel mindestens 1,50 Meter, schmalere Gehwege ganz. Gibt es auf keiner Straßenseite einen Gehweg, ist ein 1,50 Meter breiter Streifen der Fahrbahn zu räumen.",
    streumittel:
      "Zum Beispiel Splitt. Die Stadt stellt ihn an 19 Stellen kostenlos bereit. Salz ist nur in Ausnahmefällen erlaubt, zum Beispiel bei sehr starker Glätte, die sich anders nicht beseitigen lässt.",
    quelle: { href: "https://www.tuebingen.de/verwaltung/verfahren/winterdienst", title: "Stadt Tübingen: Winterdienst" },
  },
  messstetten: {
    ort: "Meßstetten",
    werktags: "bis 7 Uhr, samstags bis 8 Uhr",
    sonntags: "bis 9 Uhr",
    ende: "21 Uhr",
    breite: "Mindestens 1 Meter. Auch der Zugang vom Haus zur Fahrbahn muss 1 Meter breit frei sein.",
    streumittel: "Zum Beispiel Splitt. Salz ist grundsätzlich verboten. Ausnahmen gibt es nur in bestimmten Fällen, zum Beispiel bei Eisregen.",
    quelle: {
      href: "https://stadt-messstetten.de/fileadmin/Dateien/Cross7/Startseite/Rathaus_und_Service/Burgerservice/Ortsrecht/Streupflichtsatzung_Neufassung_2015-1717410143.pdf",
      title: "Stadt Meßstetten: Streupflichtsatzung",
    },
  },
} as const satisfies Partial<Record<CitySlug, Raeumregel>>;

export type RegelOrt = keyof typeof RAEUMREGELN;

/** Die Zeiten eines Ortes als Liste. Breite und Streumittel stehen im Ratgeber. `mehr` ergänzt, was es nur dort gibt. */
export function regelAngaben(ort: RegelOrt, mehr: readonly Angabe[] = []): Angabe[] {
  const r: Raeumregel = RAEUMREGELN[ort];
  return [
    { term: "Werktags", text: `Der Gehweg muss ${r.werktags} geräumt und gestreut sein.` },
    { term: "Sonn- und Feiertage", text: `An diesen Tagen haben Sie ${r.sonntags} Zeit.` },
    { term: "Danach", text: `Schneit es weiter oder wird es glatt, müssen Sie nachräumen. Die Pflicht endet um ${r.ende}.` },
    ...mehr,
    { term: "Breite und Streumittel", text: "Beides steht für jede Stadt im [Ratgeber zur Räum- und Streupflicht](/wissen/raeum-und-streupflicht)." },
  ];
}

export const REGEL_ZUSATZ = "Das ist eine Übersicht und keine Rechtsberatung. Maßgeblich ist die Satzung der Stadt.";
