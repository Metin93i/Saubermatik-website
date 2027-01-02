# IST-Stand der Website

**Stand:** 2027-01-02, neue Gestaltung, noch nicht live (PR 28)
**Zweck:** Zeigt, was die Website heute enthält, ohne dass man den Code lesen muss. Bei jeder Änderung an Seiten, Titeln oder Abläufen nachführen.
**Früherer Stand:** Die Fassung vor dem Umbau steht in der Git-Historie dieser Datei.

## A · Steckbrief

| Punkt | Stand |
|-------|-------|
| Technik | Next.js 16.5.3, React 19.2.4, TypeScript 5, Tailwind CSS 4, npm |
| Schrift | Archivo, selbst gehostet (`app/fonts`) |
| 3D | 14 Bilder vom eigenen 3D-Modell, mit KI realistisch gemacht und gekennzeichnet (`lib/config/modelle.ts`). Dazu zwei Bilder für den Vergleich „vorher und nachher“. Kein bewegtes 3D im Browser. Auf `/` läuft oben der Film. |
| Echte Fotos | 6 eigene Fotos und ein Video. Das Gebäude mit dem roten Sockel ist nicht dabei, auch nicht als Nahaufnahme, solange die Zustimmung des Kunden fehlt. Auf `/` direkt nach dem Film, auf passenden Leistungs- und Zielgruppenseiten als Band unter dem Seitenkopf. |
| E-Mail | Resend 6 |
| Seiten in der Sitemap | 46 |
| Fertig gebaut | alle Seiten bis auf `/kontakt/danke` |
| Fremde Server | keine. Die Content-Security-Policy erlaubt nur den eigenen Server. |
| Cookies und Statistik | keine |
| Server | Hostinger-VPS, PM2 `saubermatik-web`, Port 3000, davor nginx |
| Deploy | nach grüner Prüfung auf `main`, siehe `docs/deploy.md` |

## B · Seiten

Titel und H1 wörtlich aus der gebauten Seite. „Daten“ nennt die strukturierten Daten, die nur diese Seite hat. Betrieb (`LocalBusiness`) und Website (`WebSite`) stehen auf jeder Seite.

| Pfad | Titel | H1 | Wörter | Daten |
|------|-------|----|--------|-------|
| `/` | Gebäudereinigung Meßstetten & Zollernalbkreis \| Saubermatik | Büro, Fenster und Treppenhaus reinigen lassen. | 835 | FAQPage |
| `/leistungen` | Gebäudereinigung: Alle Leistungen im Überblick \| Saubermatik | Reinigung innen, außen und rund ums Haus | 299 | BreadcrumbList, FAQPage |
| `/leistungen/unterhaltsreinigung` | Unterhaltsreinigung im Zollernalbkreis \| Saubermatik | Unterhaltsreinigung | 817 | BreadcrumbList, Service, FAQPage |
| `/leistungen/fenster-glasreinigung` | Fensterreinigung und Glasreinigung im Zollernalbkreis | Fensterreinigung und Glasreinigung | 837 | BreadcrumbList, Service, FAQPage |
| `/leistungen/raffstore-lamellenreinigung` | Raffstore und Außenjalousien reinigen lassen \| Saubermatik | Raffstore reinigen lassen | 1016 | BreadcrumbList, Service, FAQPage |
| `/leistungen/grundreinigung` | Grund- und Bauendreinigung im Zollernalbkreis \| Saubermatik | Grundreinigung und Bauendreinigung | 730 | BreadcrumbList, Service, FAQPage |
| `/leistungen/treppenhausreinigung` | Treppenhausreinigung im Zollernalbkreis \| Saubermatik | Treppenhausreinigung | 815 | BreadcrumbList, Service, FAQPage |
| `/leistungen/hausmeisterservice` | Hausmeisterservice im Zollernalbkreis \| Saubermatik | Hausmeisterservice | 725 | BreadcrumbList, Service, FAQPage |
| `/leistungen/gruenanlagenpflege` | Gartenpflege und Grünanlagenpflege im Zollernalbkreis | Gartenpflege und Grünanlagenpflege | 643 | BreadcrumbList, Service, FAQPage |
| `/leistungen/fassadenreinigung` | Fassadenreinigung im Zollernalbkreis \| Saubermatik | Fassadenreinigung | 641 | BreadcrumbList, Service, FAQPage |
| `/leistungen/entruempelung` | Entrümpelung und Haushaltsauflösung im Zollernalbkreis | Entrümpelung und Haushaltsauflösung | 616 | BreadcrumbList, Service, FAQPage |
| `/leistungen/winterdienst` | Winterdienst im Zollernalbkreis \| Saubermatik | Winterdienst | 666 | BreadcrumbList, Service, FAQPage |
| `/zielgruppen` | Reinigung für Hausverwaltung, Büro, Praxis und Zuhause | Für wen wir arbeiten | 177 | BreadcrumbList |
| `/zielgruppen/hausverwaltungen` | Reinigung für Hausverwaltungen im Zollernalbkreis | Gebäudereinigung für Hausverwaltungen | 704 | BreadcrumbList, Service, FAQPage |
| `/zielgruppen/buero-gewerbe` | Büroreinigung im Zollernalbkreis \| Saubermatik | Büroreinigung und Gewerbereinigung | 745 | BreadcrumbList, Service, FAQPage |
| `/zielgruppen/praxen-gesundheitswesen` | Praxisreinigung im Zollernalbkreis und in Tübingen | Praxisreinigung | 637 | BreadcrumbList, Service, FAQPage |
| `/zielgruppen/privathaushalte` | Reinigung für Privathaushalte im Zollernalbkreis | Reinigung für Haus und Wohnung | 645 | BreadcrumbList, Service, FAQPage |
| `/standorte` | Einsatzgebiet: Zollernalbkreis und Umgebung \| Saubermatik | Wo wir reinigen | 508 | BreadcrumbList, FAQPage |
| `/standorte/messstetten` | Gebäudereinigung Meßstetten: Büro, Fenster \| Saubermatik | Gebäudereinigung in Meßstetten | 410 | BreadcrumbList, Service, FAQPage |
| `/standorte/albstadt` | Gebäudereinigung Albstadt: Büro, Praxis, Treppenhaus | Gebäudereinigung in Albstadt | 459 | BreadcrumbList, Service, FAQPage |
| `/standorte/balingen` | Gebäudereinigung Balingen: Büro, Praxis, Treppenhaus | Gebäudereinigung in Balingen | 464 | BreadcrumbList, Service, FAQPage |
| `/standorte/hechingen` | Gebäudereinigung Hechingen: Büro, Praxis, WEG \| Saubermatik | Gebäudereinigung in Hechingen | 571 | BreadcrumbList, Service, FAQPage |
| `/standorte/burladingen` | Gebäudereinigung Burladingen: Büro, Treppenhaus, Fenster | Gebäudereinigung in Burladingen | 487 | BreadcrumbList, Service, FAQPage |
| `/standorte/tuebingen` | Gebäudereinigung Tübingen: Praxis und Kanzlei \| Saubermatik | Gebäudereinigung in Tübingen | 541 | BreadcrumbList, Service, FAQPage |
| `/standorte/rottweil` | Gebäudereinigung Rottweil: Büro, Praxis, Treppenhaus | Gebäudereinigung in Rottweil | 488 | BreadcrumbList, Service, FAQPage |
| `/standorte/spaichingen` | Gebäudereinigung Spaichingen: Büro, Praxis, Treppenhaus | Gebäudereinigung in Spaichingen | 542 | BreadcrumbList, Service, FAQPage |
| `/standorte/tuttlingen` | Gebäudereinigung Tuttlingen: Büro und Praxis \| Saubermatik | Gebäudereinigung in Tuttlingen | 603 | BreadcrumbList, Service, FAQPage |
| `/standorte/sigmaringen` | Gebäudereinigung Sigmaringen: Büro, WEG, Glas \| Saubermatik | Gebäudereinigung in Sigmaringen | 492 | BreadcrumbList, Service, FAQPage |
| `/wissen` | Ratgeber zur Gebäudereinigung \| Saubermatik | Ratgeber | 191 | BreadcrumbList |
| `/wissen/kosten-bueroreinigung` | Was kostet eine Büroreinigung? Mit Beispiel \| Saubermatik | Was kostet eine Büroreinigung? | 1049 | BreadcrumbList, Article, FAQPage |
| `/wissen/kosten-treppenhausreinigung` | Was kostet eine Treppenhausreinigung? \| Saubermatik | Was kostet eine Treppenhausreinigung? | 996 | BreadcrumbList, Article, FAQPage |
| `/wissen/reinigungsangebote-vergleichen` | Reinigungsangebote richtig vergleichen \| Saubermatik | Reinigungsangebote vergleichen: Darauf kommt es an | 928 | BreadcrumbList, Article, FAQPage |
| `/wissen/reinigungsfirma-wechseln` | Reinigungsfirma wechseln: Ablauf und Fristen \| Saubermatik | Reinigungsfirma wechseln: So klappt es ohne Lücke | 1153 | BreadcrumbList, Article, FAQPage |
| `/wissen/kehrwoche` | Kehrwoche: Wer putzen muss und wer zahlt \| Saubermatik | Kehrwoche: Wer muss putzen und darf eine Firma ran? | 1175 | BreadcrumbList, Article, FAQPage |
| `/wissen/raeum-und-streupflicht` | Räumpflicht: Zeiten in Albstadt, Balingen und Hechingen | Räum- und Streupflicht: Wer, bis wann und womit? | 1469 | BreadcrumbList, Article, FAQPage |
| `/wissen/bauendreinigung` | Bauendreinigung: Was gehört dazu, wer zahlt? \| Saubermatik | Bauendreinigung: Was gehört dazu und wer zahlt? | 1134 | BreadcrumbList, Article, FAQPage |
| `/wissen/unterhaltsreinigung-oder-grundreinigung` | Unterhaltsreinigung oder Grundreinigung? \| Saubermatik | Unterhaltsreinigung oder Grundreinigung? | 624 | BreadcrumbList, Article, FAQPage |
| `/wissen/reinwasser-verfahren` | Fensterreinigung mit Reinwasser erklärt \| Saubermatik | Fensterreinigung mit Reinwasser: So funktioniert sie | 764 | BreadcrumbList, Article, FAQPage |
| `/wissen/raffstore-reinigen` | Raffstore reinigen: Anleitung und Abstände \| Saubermatik | Raffstore reinigen: So geht es richtig | 973 | BreadcrumbList, Article, FAQPage |
| `/ueber-uns` | Über uns: Wer wir sind und was wir anbieten \| Saubermatik | Über Saubermatik | 414 | BreadcrumbList |
| `/qualitaetsmanagement` | So arbeiten wir: Qualität in der Reinigung \| Saubermatik | So arbeiten wir | 496 | BreadcrumbList, FAQPage |
| `/secureops` | SecureOps: Kundenportal zur Gebäudereinigung \| Saubermatik | SecureOps, unser Kundenportal | 643 | BreadcrumbList, FAQPage |
| `/kontakt` | Kontakt: Angebot für Ihre Reinigung anfragen \| Saubermatik | Angebot anfragen | 528 | BreadcrumbList, FAQPage |
| `/karriere` | Karriere: Arbeiten in der Gebäudereinigung \| Saubermatik | Bei uns arbeiten | 188 | BreadcrumbList |
| `/impressum` | Impressum \| Saubermatik | Impressum | 81 | BreadcrumbList |
| `/datenschutz` | Datenschutzerklärung \| Saubermatik | Datenschutzerklärung | 1514 | BreadcrumbList |

Dazu kommen Seiten außerhalb der Sitemap:

| Pfad | Zweck |
|------|-------|
| `/kontakt/danke` | Bestätigung nach dem Absenden mit Nummer. Für Suchmaschinen gesperrt. |
| 404 | Eigene Fehlerseite mit Links zu Leistungen, Einsatzgebiet, Ratgeber und Kontakt. |
| Ladefehler | Eigene Seite mit „Seite neu laden“ und Telefonnummer (`app/error.tsx`). Sie erscheint nur, wenn eine Datei fehlt. Hat jemand ein Formular angefangen, führt ein Knopf dorthin zurück. |

### Weggefallen und weitergeleitet

- 160 Seiten „Leistung in Stadt“ (`/standorte/<stadt>/<leistung>`). Die Texte waren fast gleich. Sie leiten auf die passende Leistung oder den Ort weiter.
- Seiten für Orte ohne eigene Angaben: Mössingen, Rottenburg und Schömberg leiten auf `/standorte#nachbarorte`, die Orte weiter weg (zum Beispiel Stuttgart) auf `/standorte#projekte`. Burladingen und Spaichingen haben seit dem 01.01.2027 wieder eine eigene Seite, weil sie bei Google schon gesehen werden und es eigene Angaben gibt.
- `/expertise` und die früheren Lexikon-Seiten. Sie leiten auf passende Seiten weiter.
- Alle Regeln stehen in `lib/seo/redirects.ts`.

## C · Suche

| Punkt | Stand |
|-------|-------|
| Sitemap | `/sitemap.xml`, 46 Adressen mit dem echten Tag der letzten Änderung |
| robots.txt | alles erlaubt, auch für KI-Dienste. Nur `/api/` ist gesperrt. |
| llms.txt | Kurzfassung des Betriebs mit allen Seiten |
| Kanonische Adresse | auf jeder Seite, Grundadresse `https://www.saubermatik-reinigung.de` |
| Vorschaubilder | eigene Bilder je Bereich in `public/og` |
| Strukturierte Daten | Betrieb, Website, Pfad, Leistung, Artikel, Fragen. Nur, was sichtbar ist. |
| IndexNow | meldet nach dem Deploy neue und geänderte Seiten an Bing und andere |
| Sprache | Deutsch. Ein kurzer englischer Absatz steht auf „Über uns“. |

Jede Suchabsicht hat genau eine Seite: Meßstetten gehört zur Startseite, „Büroreinigung“ zu `/zielgruppen/buero-gewerbe`.

Jede Leistungs- und Branchenseite nennt am Ende die Orte, in denen es die Leistung gibt. Die Ortsseiten nennen alle Leistungen. So findet auch „Winterdienst Balingen“ eine passende Seite, ohne dass es dafür eine eigene braucht.

## D · Kernaussagen

- Reinigungsfirma aus Meßstetten. Aussagen zu Ansprechpartnern gibt es nicht mehr (01.01.2027).
- Das Angebot ist kostenlos und unverbindlich. Grundlage sind Fotos und die ungefähre Größe. Eine „kostenlose Besichtigung“ versprechen wir nicht mehr (02.01.2027).
- Antwort in der Regel innerhalb eines Werktags. Erreichbar Montag bis Samstag, 08:00 bis 22:00 Uhr.
- Vertretung und Kapazität werden vor Beginn schriftlich geregelt.
- Raffstore: weiche Bürsten, entmineralisiertes Wasser, kein Hochdruck. Die Bürste erfasst mehrere Lamellen auf einmal.
- Höhenarbeit geschult nach DGUV 112-198/199. Mitglied der Handwerkskammer Reutlingen.
- SecureOps ist das Kundenportal mit zwei Funktionen: Melde-QR und Meldungen mit Status. Es gehört zur Reinigung und ist keine Software zum Kauf.
- Privathaushalte: Fenster, Gartenpflege (bestätigt am 01.01.2027), Raffstores, Grundreinigung und Entrümpelung. Winterdienst und eine Haushaltshilfe stehen dort nicht (siehe G, Punkt 8).
- Keine eigenen Preise, keine Referenzen, keine Kundenzahlen. Marktwerte stehen nur mit Quelle da (RAL-Richtwerte, Betriebskostenspiegel des Mieterbunds, CleanCalc) und mit dem Hinweis, dass es keine Preise von Saubermatik sind.
- Bewertungen: nur die Zeile „30 Bewertungen bei Google, alle mit 5 Sternen“ mit Tag und Link. Zahl und Tag stehen in `lib/config/site.ts` und müssen von Hand nachgeführt werden. In den strukturierten Daten stehen sie nicht.

Orte: 13 Orte mit regelmäßiger Reinigung und vier Orte nur für größere Aufträge (Reutlingen, Villingen-Schwenningen, Überlingen, Stuttgart). Quelle: `lib/config/cities.ts`.

## E · Anfragen

| Weg | Wo |
|-----|----|
| Angebot anfragen (ein Formular auf einer Seite, Fotos möglich) | `/kontakt`. Leistung, Gebäude und Ort sind vorausgewählt, wenn man von einer passenden Seite kommt. |
| Rückruf anfordern | `/kontakt` |
| Anrufen | Kopfzeile, Seitenkopf, Abschluss jeder Seite, Fußzeile. Auf dem Handy in der festen Leiste unten. |
| WhatsApp | `/kontakt`, Fußzeile. Auf dem Handy in der festen Leiste unten. |
| Bewerbung | `/karriere` |

Alle Formulare gehen an `/api/lead`. Die Website speichert zuerst und verschickt dann. Die Mail an das Büro nennt auch die Seite, von der die Anfrage kommt. Mehr dazu in `docs/architecture.md`.

## F · Lesbarkeit für KI-Systeme

- Der ganze Text steht im ersten HTML. Er braucht kein JavaScript.
- Überschriften sind Fragen oder klare Aussagen. Die Antwort steht im ersten Satz darunter.
- Name, Adresse und Telefon sind auf jeder Seite gleich.
- Ratgeber und Ortsseiten nennen Quellen und den Tag der Prüfung.

## G · Offen, Entscheidung des Inhabers

### Angaben zum Betrieb

1. **Zeiten:** Stimmt Montag bis Samstag, 08:00 bis 22:00 Uhr?
2. **Wer kommt?** Erledigt am 01.01.2027: Dazu steht nichts auf der Seite.
3. **Versicherung:** Darf „Betriebshaftpflicht bis 10 Mio. Euro, Nachweis auf Anfrage“ wieder auf die Seite? Der Satz fehlt, bis ein Nachweis vorliegt.
4. **Reichweite:** Stimmen größere Aufträge bis Stuttgart und an den Bodensee? Der Absatz dazu auf `/standorte` ist unverändert übernommen. Er ließe sich einfacher schreiben.
5. **Winterdienst:** Gibt es ihn in allen 13 Orten, auch in Tübingen? Und auch an Sonn- und Feiertagen?
6. **Gehweg und Tonnen:** Die Seite sagt, dass wir Gehwege auf Wunsch auch ohne Schnee reinigen und Tonnen nach der Leerung zurückstellen. Stimmt beides?
7. **Desinfektion in Praxen:** Die Seite sagt sie zu, immer nach dem Hygieneplan der Praxis. Stimmt das?
8. **Privathaushalte:** Gartenpflege ist bestätigt (01.01.2027). Gibt es dort auch eine regelmäßige Reinigung der Wohnung? Davon steht nichts auf der Seite.
9. **Sonderleistungen:** Gibt es Teppichreinigung, Reinigung von Photovoltaik oder eine Hebebühne? Bisher steht nichts davon auf der Seite.
10. **Karriere:** Werden zurzeit Leute gesucht? Die Seite lädt zu einer freien Bewerbung ein und nennt keine offene Stelle.
11. **Abläufe:** Bitte die Beschreibungen der Arbeit einmal lesen. Neu formuliert sind zum Beispiel: Probe an einer kleinen Stelle, neuer Termin bei schlechtem Wetter, Raffstores herunterfahren und Automatik ausschalten, Wertsachen beim Räumen zur Seite legen, Unterlagen und Bildschirme nicht anfassen.

### Vertrauen

12. **Fotos:** Vier bis sechs eigene Fotos helfen am meisten. Gut sind: ein Büro, ein Treppenhaus, eine Praxis, eine Hecke vorher und nachher, die Ausrüstung. Sie helfen mehr als jeder weitere Text. Wer zu sehen ist, muss zustimmen.
13. **Bewertungen:** Entschieden am 01.01.2027: Die Zeile bleibt mit Zahl und Sternen. 30 Bewertungen, Schnitt 5,0, am 01.01.2027 im Google-Profil nachgeprüft. Vor dem Start und danach jeden Monat prüfen. Kommt eine Bewertung mit weniger Sternen dazu, muss der Satz „alle mit 5 Sternen“ geändert werden.
14. **E-Mail-Adresse:** Sie steht nur im Impressum und im Datenschutz. Soll sie auch auf die Kontaktseite? Dann muss jemand das Postfach täglich lesen.

### Technik und Recht

15. **Aufbewahrung:** Anfragen werden nach 180 Tagen gelöscht. Passt das?
16. **Postfach:** Wer betreibt das E-Mail-Postfach? Der Name gehört in die Datenschutzerklärung. Die Stelle ist in `content/seiten/datenschutz.ts` markiert.
17. **Kundenportal:** Die Anmeldung ist nicht verlinkt. Welche Adresse soll dort stehen?
18. **Klicks zählen:** „Anrufen“ und „WhatsApp“ werden nicht gezählt. Die Seite verspricht „keine Statistik“.

### Vor dem Start

19. **Büro-Kosten:** Das Rechenbeispiel in `/wissen/kosten-bueroreinigung` einmal mit eigenen Angeboten vergleichen. Liegen sie weit daneben, das Beispiel ändern.
20. **Burladingen und Spaichingen:** Stimmen die Leistungen auf beiden Seiten? Die Satzung von Spaichingen ist von 1990. Ein Anruf bei der Stadt klärt, ob sie noch gilt.
21. **Google Search Console:** Beim Start die Sitemap einreichen. Danach prüfen, ob die Website dort für die KI-Funktionen der Suche eingeschlossen ist.
22. **Mülltonnen in Tübingen und Tuttlingen:** Dort gelten ab Januar 2027 neue Regeln. Die Angaben in `content/orte/` mit den Seiten der Landkreise vergleichen.

### Regelmäßig prüfen

- **Bei einer Tarifeinigung im Gebäudereiniger-Handwerk:** 15,00 und 25,50 Euro in `content/ratgeber/kosten-bueroreinigung.ts`. Bis Dezember 2026 gab es für 2027 keinen neuen Tarif.
- **Jeden Herbst:** neuer Betriebskostenspiegel des Mieterbunds (0,21 und 0,15 Euro) in den Ratgebern und bei Hausmeisterservice, Treppenhaus und Grünanlagen.
- **Vor jedem Winter:** Winterregeln und Satzungen in `content/orte/raeumregeln.ts`.
- **Im Januar 2027:** Steuerbonus nach § 35a EStG (`content/ratgeber/kosten-treppenhausreinigung.ts`, `content/branchen/privathaushalte.ts`).
