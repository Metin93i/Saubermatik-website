# IST-Stand der Website

**Stand:** 2026-12-23, Branch `claude/sweet-dirac-cgtxav` (neue Gestaltung, noch nicht live)
**Zweck:** Zeigt, was die Website heute enthält, ohne dass man den Code lesen muss. Bei jeder Änderung an Seiten, Titeln oder Abläufen nachführen.
**Früherer Stand:** Die Fassung vor dem Umbau steht in der Git-Historie dieser Datei.

## A · Steckbrief

| Punkt | Stand |
|-------|-------|
| Technik | Next.js 16.2.6, React 19.2.4, TypeScript 5, Tailwind CSS 4, npm |
| Schrift | Archivo, selbst gehostet (`app/fonts`) |
| 3D | three 0.188.0 und @react-three/fiber 9.8.2, nur auf `/` und `/leistungen/raffstore-lamellenreinigung` |
| E-Mail | Resend 6 |
| Seiten in der Sitemap | 38 |
| Fertig gebaut | alle Seiten bis auf `/kontakt/danke` |
| Fremde Server | keine. Die Content-Security-Policy erlaubt nur den eigenen Server. |
| Cookies und Statistik | keine |
| Server | Hostinger-VPS, PM2 `saubermatik-web`, Port 3000, davor nginx |
| Deploy | nach grüner Prüfung auf `main`, siehe `docs/deploy.md` |

## B · Seiten

Titel und H1 wörtlich aus der gebauten Seite. „Daten“ nennt die strukturierten Daten, die nur diese Seite hat. Betrieb (`LocalBusiness`) und Website (`WebSite`) stehen auf jeder Seite.

| Pfad | Titel | H1 | Wörter | Daten |
|------|-------|----|--------|-------|
| `/` | Gebäudereinigung im Zollernalbkreis \| Saubermatik | Gebäudereinigung im Zollernalbkreis | 612 | FAQPage |
| `/leistungen` | Leistungen: Gebäudereinigung im Zollernalbkreis \| Saubermatik | Reinigung innen, außen und im Winter | 231 | BreadcrumbList, FAQPage |
| `/leistungen/unterhaltsreinigung` | Unterhaltsreinigung im Zollernalbkreis \| Saubermatik | Unterhaltsreinigung | 549 | BreadcrumbList, Service, FAQPage |
| `/leistungen/fenster-glasreinigung` | Fenster- und Glasreinigung im Zollernalbkreis \| Saubermatik | Fenster- und Glasreinigung | 578 | BreadcrumbList, Service, FAQPage |
| `/leistungen/raffstore-lamellenreinigung` | Raffstore reinigen lassen mit Reinwasser \| Saubermatik | Raffstore reinigen lassen | 664 | BreadcrumbList, Service, FAQPage |
| `/leistungen/grundreinigung` | Grundreinigung und Baureinigung \| Saubermatik | Grundreinigung und Baureinigung | 503 | BreadcrumbList, Service, FAQPage |
| `/leistungen/treppenhausreinigung` | Treppenhausreinigung im Zollernalbkreis \| Saubermatik | Treppenhausreinigung | 564 | BreadcrumbList, Service, FAQPage |
| `/leistungen/hausmeisterservice` | Hausmeisterservice im Zollernalbkreis \| Saubermatik | Hausmeisterservice | 548 | BreadcrumbList, Service, FAQPage |
| `/leistungen/gruenanlagenpflege` | Grünanlagenpflege im Zollernalbkreis \| Saubermatik | Grünanlagenpflege | 484 | BreadcrumbList, Service, FAQPage |
| `/leistungen/winterdienst` | Winterdienst im Zollernalbkreis \| Saubermatik | Winterdienst | 480 | BreadcrumbList, Service, FAQPage |
| `/leistungen/fassadenreinigung` | Fassadenreinigung im Zollernalbkreis \| Saubermatik | Fassadenreinigung | 464 | BreadcrumbList, Service, FAQPage |
| `/leistungen/entruempelung` | Entrümpelung und Haushaltsauflösung \| Saubermatik | Entrümpelung und Haushaltsauflösung | 455 | BreadcrumbList, Service, FAQPage |
| `/zielgruppen` | Gebäudereinigung für Verwaltung, Büro und Praxis \| Saubermatik | Für wen wir arbeiten | 190 | BreadcrumbList |
| `/zielgruppen/hausverwaltungen` | Gebäudereinigung für Hausverwaltungen und WEG \| Saubermatik | Gebäudereinigung für Hausverwaltungen | 496 | BreadcrumbList, Service, FAQPage |
| `/zielgruppen/buero-gewerbe` | Büroreinigung im Zollernalbkreis \| Saubermatik | Büroreinigung und Gewerbereinigung | 427 | BreadcrumbList, Service, FAQPage |
| `/zielgruppen/praxen-gesundheitswesen` | Praxisreinigung im Zollernalbkreis \| Saubermatik | Praxisreinigung | 418 | BreadcrumbList, Service, FAQPage |
| `/standorte` | Einsatzgebiet: Zollernalbkreis und Umgebung \| Saubermatik | Gebäudereinigung rund um Meßstetten | 383 | BreadcrumbList, FAQPage |
| `/standorte/albstadt` | Gebäudereinigung Albstadt für Firmen und WEG \| Saubermatik | Gebäudereinigung in Albstadt | 518 | BreadcrumbList, Service, FAQPage |
| `/standorte/balingen` | Gebäudereinigung Balingen: Büro, Praxis, Glas \| Saubermatik | Gebäudereinigung in Balingen | 542 | BreadcrumbList, Service, FAQPage |
| `/standorte/hechingen` | Gebäudereinigung Hechingen: Büro, Praxis, WEG \| Saubermatik | Gebäudereinigung in Hechingen | 540 | BreadcrumbList, Service, FAQPage |
| `/standorte/tuebingen` | Gebäudereinigung Tübingen: Büro, Praxis, WEG \| Saubermatik | Gebäudereinigung in Tübingen | 526 | BreadcrumbList, Service, FAQPage |
| `/standorte/rottweil` | Gebäudereinigung Rottweil: Büro, WEG und Glas \| Saubermatik | Gebäudereinigung in Rottweil | 496 | BreadcrumbList, Service, FAQPage |
| `/standorte/tuttlingen` | Gebäudereinigung Tuttlingen: Büro und Praxis \| Saubermatik | Gebäudereinigung in Tuttlingen | 543 | BreadcrumbList, Service, FAQPage |
| `/standorte/sigmaringen` | Gebäudereinigung Sigmaringen: Büro, WEG, Glas \| Saubermatik | Gebäudereinigung in Sigmaringen | 513 | BreadcrumbList, Service, FAQPage |
| `/wissen` | Ratgeber zur Gebäudereinigung \| Saubermatik | Ratgeber | 143 | BreadcrumbList |
| `/wissen/raffstore-reinigen` | Raffstore reinigen: Anleitung und Abstände \| Saubermatik | Raffstore reinigen: So geht es richtig | 762 | BreadcrumbList, Article, FAQPage |
| `/wissen/reinwasser-verfahren` | Fensterreinigung mit Reinwasser erklärt \| Saubermatik | Fensterreinigung mit Reinwasser: So funktioniert sie | 623 | BreadcrumbList, Article, FAQPage |
| `/wissen/kosten-treppenhausreinigung` | Was kostet eine Treppenhausreinigung? \| Saubermatik | Was kostet eine Treppenhausreinigung? | 683 | BreadcrumbList, Article, FAQPage |
| `/wissen/reinigungsangebote-vergleichen` | Reinigungsangebote richtig vergleichen \| Saubermatik | Reinigungsangebote vergleichen: Darauf kommt es an | 618 | BreadcrumbList, Article, FAQPage |
| `/wissen/unterhaltsreinigung-oder-grundreinigung` | Unterhaltsreinigung oder Grundreinigung? \| Saubermatik | Unterhaltsreinigung oder Grundreinigung? | 474 | BreadcrumbList, Article, FAQPage |
| `/wissen/raeum-und-streupflicht` | Räum- und Streupflicht in acht Städten \| Saubermatik | Räum- und Streupflicht: Wer, bis wann und womit? | 1122 | BreadcrumbList, Article, FAQPage |
| `/ueber-uns` | Über uns: Gebäudereinigung aus Meßstetten \| Saubermatik | Gebäudereinigung aus Meßstetten | 422 | BreadcrumbList |
| `/qualitaetsmanagement` | So arbeiten wir: Qualität in der Reinigung \| Saubermatik | So arbeiten wir | 447 | BreadcrumbList, FAQPage |
| `/secureops` | SecureOps: Kundenportal zur Gebäudereinigung \| Saubermatik | SecureOps, unser Kundenportal | 487 | BreadcrumbList, FAQPage |
| `/kontakt` | Kontakt: Angebot für Ihre Reinigung anfragen \| Saubermatik | Angebot anfragen | 514 | BreadcrumbList, FAQPage |
| `/karriere` | Karriere: Arbeiten in der Gebäudereinigung \| Saubermatik | Bei uns arbeiten | 185 | BreadcrumbList |
| `/impressum` | Impressum \| Saubermatik | Impressum | 81 | BreadcrumbList |
| `/datenschutz` | Datenschutzerklärung \| Saubermatik | Datenschutzerklärung | 1353 | BreadcrumbList |

Dazu kommen Seiten außerhalb der Sitemap:

| Pfad | Zweck |
|------|-------|
| `/kontakt/danke` | Bestätigung nach dem Absenden mit Nummer. Für Suchmaschinen gesperrt. |
| 404 | Eigene Fehlerseite mit Links zu Leistungen, Einsatzgebiet, Ratgeber und Kontakt. |
| `/modell/<kennung>` | Werkzeug für Standbilder. Nur beim Entwickeln erreichbar. |

### Weggefallen und weitergeleitet

- 160 Seiten „Leistung in Stadt“ (`/standorte/<stadt>/<leistung>`). Die Texte waren fast gleich. Sie leiten auf die passende Leistung oder den Ort weiter.
- Seiten für Orte ohne eigene Angaben, zum Beispiel Burladingen oder Stuttgart. Diese Orte stehen jetzt in der Übersicht `/standorte`.
- `/expertise` und die früheren Lexikon-Seiten. Sie leiten auf passende Seiten weiter.
- Alle Regeln stehen in `lib/seo/redirects.ts`.

## C · Suche

| Punkt | Stand |
|-------|-------|
| Sitemap | `/sitemap.xml`, 38 Adressen mit dem echten Tag der letzten Änderung |
| robots.txt | alles erlaubt, auch für KI-Dienste. Nur `/api/` ist gesperrt. |
| llms.txt | Kurzfassung des Betriebs mit allen Seiten |
| Kanonische Adresse | auf jeder Seite, Grundadresse `https://www.saubermatik-reinigung.de` |
| Vorschaubilder | eigene Bilder je Bereich in `public/og` |
| Strukturierte Daten | Betrieb, Website, Pfad, Leistung, Artikel, Fragen. Nur, was sichtbar ist. |
| IndexNow | meldet nach dem Deploy neue und geänderte Seiten an Bing und andere |
| Sprache | Deutsch. Ein kurzer englischer Absatz steht auf „Über uns“. |

Jede Suchabsicht hat genau eine Seite: Meßstetten gehört zur Startseite, „Büroreinigung“ zu `/zielgruppen/buero-gewerbe`.

## D · Kernaussagen

- Inhabergeführt, aus Meßstetten. Ansprechpartner ist der Inhaber persönlich.
- Besichtigung und Angebot sind kostenlos und unverbindlich.
- Antwort in der Regel innerhalb eines Werktags. Erreichbar Montag bis Samstag, 08:00 bis 22:00 Uhr.
- Vertretung und Kapazität werden vor Beginn schriftlich geregelt.
- Raffstore: jede Lamelle einzeln, weiche Bürsten, entmineralisiertes Wasser, kein Hochdruck.
- Höhenarbeit geschult nach DGUV 112-198/199. Mitglied der Handwerkskammer Reutlingen.
- SecureOps ist das Kundenportal mit drei Funktionen: Melde-QR, Anfragen mit Status, Dokumente. Es gehört zur Reinigung und ist keine Software zum Kauf.
- Keine Preise, keine Bewertungen, keine Referenzen, keine Kundenzahlen.

Orte: 13 Orte mit regelmäßiger Reinigung und vier Orte nur für einzelne Aufträge (Reutlingen, Villingen-Schwenningen, Überlingen, Stuttgart). Quelle: `lib/config/cities.ts`.

## E · Anfragen

| Weg | Wo |
|-----|----|
| Angebot anfragen (drei Schritte, Fotos möglich) | `/kontakt`. Leistung und Ort sind vorausgewählt, wenn man von einer passenden Seite kommt. |
| Rückruf anfordern | `/kontakt` |
| Anrufen | Kopfzeile, Seitenkopf, Abschluss jeder Seite, Fußzeile. Auf dem Handy in der festen Leiste unten. |
| WhatsApp | `/kontakt`, Fußzeile. Auf dem Handy in der festen Leiste unten. |
| Bewerbung | `/karriere` |

Alle Formulare gehen an `/api/lead`. Die Website speichert zuerst und verschickt dann. Mehr dazu in `docs/architecture.md`.

## F · Lesbarkeit für KI-Systeme

- Der ganze Text steht im ersten HTML. Er braucht kein JavaScript.
- Überschriften sind Fragen oder klare Aussagen. Die Antwort steht im ersten Satz darunter.
- Name, Adresse und Telefon sind auf jeder Seite gleich.
- Ratgeber und Ortsseiten nennen Quellen und den Tag der Prüfung.

## G · Offen, Entscheidung des Inhabers

1. **Zeiten:** Stimmt Montag bis Samstag, 08:00 bis 22:00 Uhr?
2. **Versicherung:** Darf „Betriebshaftpflicht bis 10 Mio. Euro, Nachweis auf Anfrage“ wieder auf die Seite? Der Satz fehlt, bis ein Nachweis vorliegt.
3. **Reichweite:** Stimmen einzelne Aufträge bis Stuttgart und an den Bodensee?
4. **Sonderleistungen:** Gibt es Teppichreinigung, Reinigung von Photovoltaik, Desinfektion oder Hebebühne? Bisher steht nichts davon auf der Seite.
5. **Person:** Name und Foto des Inhabers auf „Über uns“ würden Vertrauen schaffen.
6. **Bewertungen:** Gibt es ein Google-Unternehmensprofil mit echten Bewertungen?
7. **Aufbewahrung:** Anfragen werden nach 180 Tagen gelöscht. Passt das?
8. **Kundenportal:** Die Anmeldung ist nicht verlinkt. Welche Adresse soll dort stehen?
9. **Winterregeln und Satzungen:** Vor jedem Winter in `content/orte/raeumregeln.ts` prüfen.
