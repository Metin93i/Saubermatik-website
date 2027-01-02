# Architektur der Website

Stand: 2027-01-02. Beschreibt die Technik hinter der neuen Gestaltung. Was auf den Seiten steht, zeigt `docs/AUDIT-WEBSEITE.md`. Regeln für Farben, Schrift, 3D und Bewegung stehen in `AGENTS.md` unter „Gestaltung“.

## Kurz gesagt

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.
- Alle Seiten entstehen beim Build als fertiges HTML. Dynamisch sind nur die Dankeseite und die Schnittstellen für Formulare.
- Texte liegen als Daten in `content/`. Die Bausteine in `components/` zeigen sie an.
- Die Seite lädt nichts von fremden Servern. Eine Content-Security-Policy sichert das ab.

## Ordner

| Ordner | Inhalt |
|--------|--------|
| `app/` | Adressen der Website. Eine Seitendatei holt nur den passenden Inhalt und gibt ihn an einen Baustein. Dazu Stile und Schrift. |
| `content/` | Alle Texte: `leistungen/`, `branchen/`, `orte/`, `ratgeber/`, `seiten/` und die Startseite. `gebiet.ts` baut die Listen der Orte und Leistungen. |
| `components/ui/` | Bausteine für Unterseiten: Seitenkopf, Abschnitt, Fotoreihe, Vergleich, Schaufenster, Bereiche, Tabelle, Schritte, Fragen, Karte, Abschluss. |
| `components/home/` | Startseite: Film, echte Fotos, Leistungen, Vorher und Nachher, Privat oder Betrieb, Ablauf, Kurzprofil. |
| `components/anfrage/` | Formulare: Angebot, Rückruf, Bewerbung. |
| `components/secureops/` | Beispielansicht des Kundenportals zum Ausprobieren. |
| `lib/anfrage/` | Prüfen, Speichern und Verschicken von Anfragen. |
| `lib/config/` | Stammdaten: Leistungen, Orte, Branchen, Telefon, Zeiten, Menü. Dazu die Verzeichnisse der Fotos und 3D-Modelle. |
| `lib/seo/` | Titel, strukturierte Daten, Seitenliste, Weiterleitungen. |
| `scripts/` | Werkzeuge für Bilder. Laufen nur von Hand. |
| `ops/` | Deploy, nginx-Vorlage, Meldung neuer Seiten an Suchmaschinen. |

## Aufbau einer Seite

Eine Unterseite ist ein Objekt vom Typ `PageContent` (`content/types.ts`): Titel, Beschreibung, H1, Einleitung, Abschnitte, Fragen und Abschluss. `components/ui/Inhaltsseite.tsx` macht daraus die Seite, `lib/seo/meta.ts` den Kopf für Suchmaschinen und `lib/seo/jsonld.ts` die strukturierten Daten.

Besonderheiten:

- Links im Text schreibt man als `[Text](/pfad)`.
- Hat eine Linkliste zu jedem Eintrag ein Bild, zeigt sie automatisch das Schaufenster (`Schaufenster.tsx`).
- `layout: "breit"` stellt die Überschrift über den Inhalt. `knopf: true` setzt „Angebot anfragen“ unter die Überschrift. Das gibt es nur dort, wo es um Preis oder Angebot geht.
- `fotos` zeigt zwei bis vier echte Fotos als Band direkt unter dem Seitenkopf (`Fotoreihe.tsx`). Darüber steht „Echte Fotos von unseren Einsätzen“, damit niemand sie mit den 3D-Modellen verwechselt.
- Der Block `bereiche` stellt Leistungen als Liste neben ein Foto. Die Ortsseiten nutzen ihn.
- `bewertung: true` zeigt im Seitenkopf die Zeile zu den Bewertungen bei Google. Zahl und Tag stehen an einer Stelle in `lib/config/site.ts`.
- `cta.photo` wählt das Foto im orangen Abschluss. Ohne Angabe ist es die Grünpflege, `false` lässt es weg.
- Seiten zu Leistungen und Branchen bekommen am Ende von selbst die Liste der Orte. Sie passt zu `areaServed` in den strukturierten Daten.
- Ratgeber haben oben ein Verzeichnis ihrer Abschnitte (`Verzeichnis.tsx`).
- Weiße und graue Abschnitte wechseln sich von selbst ab, auch bei den Fragen und bei „Passt dazu“.
- `updatedAt` ist der echte Tag der letzten inhaltlichen Änderung. Er steht unten auf der Seite und in der Sitemap. Nie automatisch setzen.

### Rezepte

| Vorhaben | Schritte |
|----------|----------|
| Text ändern | Datei in `content/` ändern, `updatedAt` auf den Tag setzen. |
| Neuer Ratgeber | Datei in `content/ratgeber/` anlegen und in `index.ts` eintragen. Seite, Übersicht, Sitemap und llms.txt folgen von selbst. |
| Neuer Ort mit eigener Seite | In `lib/config/cities.ts` `page: true` setzen und einen Inhalt in `content/orte/` anlegen. Nur mit eigenen Tatsachen zum Ort, nie als Kopie. |
| Adresse einer Seite ändern | Alte Adresse in `lib/seo/redirects.ts` eintragen. Dort nichts löschen. |
| Foto tauschen | Foto in `public/images` ablegen, in `lib/config/photos.ts` eintragen, `node scripts/bilder.mjs` ausführen. |

## Stile

Alle Stile landen in einer Datei. `app/stile.css` ist die Liste, `app/globals.css` enthält Farben, Schrift, Raster und Knöpfe. Jeder Baustein hat seine eigene Stildatei daneben, zum Beispiel `components/ui/schritte.css`.

- Eine neue Stildatei in `app/stile.css` eintragen und nicht im Baustein laden. Sonst holt jede Seite wieder viele kleine Dateien, bevor sie etwas zeigt. Außerdem hinge das Aussehen dann davon ab, von welcher Seite jemand kommt.
- Farben und Abstände kommen aus den Werten in `globals.css`. Regeln dazu stehen in `AGENTS.md`.

## Anfragen

```mermaid
flowchart LR
  F[Formular] -->|POST /api/lead| P[Prüfen]
  P -->|Fehler| F
  P --> S[Speichern auf dem Server]
  S --> D[Dankeseite mit Nummer]
  S --> V[E-Mail an das Büro]
  V -->|klappt| G[Bestätigung an den Kunden]
  V -->|klappt nicht| W[Wiederholen alle 10 Minuten]
  W --> V
```

- **Eine Schnittstelle für alles:** `app/api/lead/route.ts`. Das Feld `art` unterscheidet `anfrage`, `rueckruf` und `bewerbung`.
- **Erst speichern, dann verschicken.** Fällt der Mailversand aus, geht keine Anfrage verloren. Lehnt der Mail-Dienst eine Nachricht ab, geht sie noch einmal ohne Antwortadresse und dann ohne Anhänge hinaus. Eine vertippte Adresse oder ein kaputtes Foto hält so keine Anfrage auf.
- **Ablage:** Ordner aus `LEAD_DATA_DIR`, sonst `/var/lib/saubermatik-web/daten` auf dem Server, sonst `~/saubermatik-daten`. Unterordner `versand`, `offen`, `gesendet`, `defekt` und `dateien`. Löschung nach 180 Tagen (`AUFBEWAHRUNG_TAGE` in `lib/anfrage/felder.ts`). Die Zahl steht auch in der Datenschutzerklärung.
- **Fragen passen zur Leistung:** Schritt 2 zeigt nur, was zur Auswahl gehört. Beispiel: Beim Winterdienst fragt das Formular nach den Flächen draußen und nicht nach der Häufigkeit. Die Zuordnung steht oben in `Anfrageformular.tsx` (`FUER`).
- **Vorauswahl:** Wer von einer Seite zu einer Leistung, Branche oder einem Ort kommt, findet das im Formular schon ausgewählt (`anfrageLink` in `lib/config/navigation.ts`). Jede Adresse trägt ihre Vorauswahl nur einmal ein. Was jemand selbst wählt, einträgt oder abwählt, bleibt.
- **Herkunft:** Die Mail an das Büro nennt die Seite, von der aus jemand das Formular geöffnet hat (`herkunft.ts`). Rechtstexte zählen nicht mit.
- **Störungen fallen auf:** `/api/lead/status` meldet, ob Anfragen im Büro ankommen. Der Deploy fragt dort nach, siehe `docs/deploy.md`.
- **Eingaben bleiben erhalten**, wenn jemand kurz auf eine andere Seite geht. Sie stehen nur im Arbeitsspeicher des Tabs (`useFormular.ts`, `stand.ts`, `ablage.ts`), nie auf dem Gerät.
- **Senden läuft weiter**, wenn jemand dabei die Seite wechselt. Klappt es, kommt die Dankeseite. Klappt es nicht, führt die Website zurück zum Formular und zeigt dort die Meldung. Eine zweite Anfrage entsteht dabei nicht. Das Formular bleibt gesperrt, bis die Dankeseite da ist, auch nach der Zurück-Taste (`stand.ts`).
- **Klick genau im falschen Augenblick:** Die Dankeseite braucht im schwachen Netz etwa eine Sekunde. Bricht ein Link oder die Zurück-Taste den Wechsel ab, geht es noch einmal dorthin (`bisZurDankeseite` in `useFormular.ts`).
- **Niemand geht, ohne die Meldung gesehen zu haben:** Scheitert das Senden, während schon eine andere Seite lädt oder das Menü die Meldung verdeckt, führt die Website dorthin zurück (`bisGesehen` in `useFormular.ts`). Wer die Meldung im Bild hatte und danach tippt, darf gehen.
- **Funkloch:** Das Formular lädt seine eigene Seite beim ersten Eintrag vorab, etwa 6 KB. So klappt der Weg zurück zur Meldung auch ohne Netz.
- **Doppelklick:** Nach jedem Schrittwechsel nimmt das Formular eine halbe Sekunde keine Klicks an. Sonst träfe der zweite Klick eine Antwort im nächsten Schritt (`ruhe` in `Anfrageformular.tsx`).
- **Ohne JavaScript** funktionieren die Formulare ebenfalls. Dann antwortet der Server mit einer eigenen Seite. Kommt das Skript nicht an, stehen nach sechs Sekunden alle Fragen untereinander.
- **Schutz:** Nur Sendungen von der eigenen Seite, höchstens 8 je IP-Adresse in 10 Minuten, höchstens 3 Bestätigungen je Empfänger und Tag. Die Bestätigung enthält nichts, was jemand frei eintippen konnte. Sonst ließe sich damit fremde Werbung verschicken. Dateien werden am Inhalt erkannt, nicht am Namen. Verdächtige Anfragen werden markiert, nicht gelöscht. Sie bekommen keine Bestätigung.
- **Protokoll:** Im Serverlog stehen nur Nummer und Zustand, nie Namen oder Adressen.
- **E-Mail:** Resend. Schlüssel und Empfänger stehen in `.env.local` auf dem Server, siehe `.env.example`.

## Suche und KI-Suche

| Baustein | Datei |
|----------|-------|
| Liste aller Seiten, Quelle für Sitemap und llms.txt | `lib/seo/pages.ts` |
| Titel, Beschreibung, Vorschaubild, kanonische Adresse | `lib/seo/meta.ts` |
| Strukturierte Daten: ein Betrieb, eine Adresse, Leistungen, Fragen, Pfad | `lib/seo/jsonld.ts` |
| Weiterleitungen der alten Adressen | `lib/seo/redirects.ts` |
| Text für KI-Systeme | `app/llms.txt/route.ts` |
| Regeln für Suchmaschinen und KI-Dienste | `app/robots.ts` |
| Meldung neuer und geänderter Seiten an Bing und andere | `ops/indexnow.mjs` |

Es gibt genau einen `LocalBusiness`-Eintrag mit der echten Adresse. Orte im Einsatzgebiet stehen in `areaServed`, nie als eigener Betrieb. Bewertungen, Preise und Sterne gibt es nicht, weil es dafür keine Grundlage auf der Seite gibt.

`htmlLimitedBots: /.*/` in `next.config.ts` sorgt dafür, dass Titel und Beschreibung für jeden Besucher im ersten HTML stehen.

## Bilder

Der Bilddienst von Next.js ist aus. In Version 16.2.6 blieb ein Bild für alle Besucher hängen, wenn jemand die Seite während des ersten Ladens verließ. Stattdessen liegen alle Größen fertig in `public/bild`.

| Skript | Zweck | Wann |
|--------|-------|------|
| `public/3d` | Originale der 3D-Modelle, siehe unten. | Von Hand |
| `public/video` | Kurze stumme Videos von Einsätzen, ohne Ton und ohne Standortdaten. Gezeigt mit `components/ui/Film.tsx`. | Von Hand mit ffmpeg |
| `public/film/v2` | Startfilm als Bildfolge: 337 Bilder quer (1600 × 900) und 337 hoch (810 × 1728), vier gleich lange Kapitel mit je 84 Bildern. `components/home/Startfilm.tsx` malt sie beim Scrollen auf eine Leinwand. Die Höhe der Strecke steht in `start.css` und gilt schon vor dem Start des Skripts, sonst stimmt die Zurück-Taste nicht. Neue Bilder kommen in einen neuen Ordner (`v3`), weil Browser die alten ein Jahr behalten. | Eigene 3D-Vorlage aus Blender, daraus ein KI-Film (Seedance), Schnitt mit Python. Quellen und Anleitung im Projektordner unter `website/film/neu/quelle/v2` |
| `scripts/bilder.mjs` | Rechnet alle Bilder auf feste Breiten (`public/bild`, `lib/config/bilder.json`). Mit `schnitt` zeigt die Seite nur einen Teil eines Fotos. Das Original bleibt, wie es ist. | Nach jeder Änderung an `public/3d` oder an einem Foto |
| `scripts/vorschaubilder.mjs` | Baut die Vorschaubilder für geteilte Links (`public/og`). Braucht Playwright. | Nach einer Änderung an Motiven oder Logo |

Alle erzeugten Dateien gehören mit ins Repository. Auf dem Server läuft keines dieser Skripte.

Das wichtigste Bild einer Seite lädt mit Vorrang (`vorrang` in `Bild.tsx`). Das übernimmt `Vorladen.tsx` im Browser. Ein `preload` in einer Server-Komponente würde schon wirken, wenn irgendwo ein Link zu dieser Seite sichtbar ist. Dann laden Besucher Bilder, die sie nie sehen.

## 3D-Modelle

- Die Modelle sind fertige Bilder, alle am selben Gebäude. Grundlage ist das eigene 3D-Modell, das bis zum 01.01.2027 im Browser lief. Jedes Standbild davon ging einzeln als Vorlage durch eine Bild-KI. Motiv, Aufbau und Blickwinkel sind gleich geblieben, Material und Licht sind neu. Ein bewegtes 3D im Browser gibt es nicht mehr. `three` und `@react-three/fiber` sind entfernt, der alte Code steht im Git-Verlauf (`components/three`).
- `lib/config/modelle.ts` ist das Verzeichnis mit Datei und Bildbeschreibung. Die Originale liegen in `public/3d` (2400 × 1600).
- Neues Modell: Bild als WebP nach `public/3d` legen, in `modelle.ts` eintragen, dann `bilder.mjs` und `vorschaubilder.mjs` ausführen. `blick` hält die Person in schmalen Ausschnitten im Bild. `nah` ist die Nahaufnahme für die kleinen Felder der Startseite. Auf Tablet und Rechner rückt der Blick höchstens 1,45-fach heran, damit das Gebäude zu erkennen bleibt.
- Erstellt am 02.01.2027 mit Higgsfield, Modell `nano_banana_3`, 2k, 3 zu 2. Texte, Vorlagen und Originale liegen im Projektordner unter `website/bilder-leistungen/nach-vorlage`. Für Außenansichten bekommt die KI die Vorlage und das fertige Bild `haus` für die Materialien. Für Innenansichten bekommt sie nur die Vorlage, sonst übernimmt sie den falschen Blickwinkel. Automarken sind von Hand entfernt.
- `vorher` und `nachher` gehören nur zum Vergleich (`Vergleich.tsx`). Sie sind aus dem Bild `grund` entstanden und liegen genau übereinander.
- `Hinweis3D.tsx` schreibt „3D-Modell, mit KI erstellt“ an jedes große Modell. Bei den kleinen Feldern auf der Startseite steht derselbe Hinweis im Satz darüber. `HinweisFoto` in derselben Datei sagt an großen Fotos, dass sie echt sind.

## Orange beim Scrollen

| Klasse | Wo | Was passiert |
|--------|----|--------------|
| `.abschluss` | Ende jeder Seite | Die orange Fläche zieht sich schräg von links nach rechts auf. |
| `.orangezug` | „In drei Schritten zum Angebot“ und breite Abschnitte, die mit Schritten beginnen | Dasselbe, aber langsamer. Die Kante erreicht einen Schritt nach dem anderen. |
| `.durchzug` | Felder der Leistungen und große Linklisten, nur ohne Maus | Eine orange Bahn zieht durch die Zeile in der Mitte des Bildschirms. Mit Maus passiert das beim Zeigen. |
| `.vergleich` | Startseite und Grundreinigung | Eine orange Kante wischt das Bild von vorher nach nachher. |

Alles läuft über `animation-timeline: view()` ohne Skript und dreht sich beim Hochscrollen um. Kann ein Browser das nicht oder ist „weniger Bewegung“ eingestellt, steht die orange Fläche von Anfang an da. Beim Vergleich steht die Kante dann in der Mitte.

## Wenn etwas nicht lädt

| Datei | Wann sie erscheint |
|-------|--------------------|
| `app/not-found.tsx` | Die Adresse gibt es nicht. |
| `app/error.tsx` | Eine Datei fehlt oder eine Seite stürzt ab. Kopf und Fuß bleiben stehen. |
| `app/global-error.tsx` | Auch Kopf oder Fuß lassen sich nicht zeigen. Letzter Ausweg, deshalb mit eigenen Stilen. |

Eine Datei fehlt zum Beispiel bei schlechtem Handynetz oder kurz nach einem Deploy. Antwortet der Server, lädt `error.tsx` die Seite einmal von selbst neu. Sonst stehen dort ein Knopf zum Neuladen und die Telefonnummer. Hat jemand eine Anfrage angefangen, lädt nichts von selbst neu. Sonst wären die Eingaben weg. Stattdessen führt ein Knopf zurück zum Formular. Ohne diese Dateien zeigt Next.js eine englische Meldung.

## Sprünge auf derselben Seite

Für einen Link wie `#rueckruf` legt der Browser selbst einen Eintrag im Verlauf an. Next.js kennt ihn nicht. Mit der Zurück-Taste bliebe sonst die falsche Seite unter der richtigen Adresse stehen, oder das Formular lädt neu und ist leer. `components/Sprungmarken.tsx` trägt den Eintrag nach. Die Datei gehört in `app/layout.tsx` und gilt für alle Seiten.

## Bedienung für alle

- Alles geht mit Tastatur, Vorlesehilfe, großer Schrift und im Kontrastmodus des Geräts. Maßstab ist WCAG 2.2, Stufe AA.
- Feste Leisten dürfen den Fokus nicht verdecken. Dafür sorgen `scroll-padding` in `app/globals.css` und im Menü.
- Lange Wörter in Überschriften brauchen Platz. Sechs Schritte stehen am Rechner deshalb immer in zwei Reihen, fünf nur auf schmalen Rechnern (`schritte.css`).
- Medienabfragen stehen in `rem`. Stellt jemand die Schrift im Browser größer, kommt das Layout für schmale Bildschirme. Geprüft bis 195 Pixel Breite, das entspricht doppelter Schrift auf dem Handy. Unter 20, 16,5 und 13 `rem` trennen immer kürzere Wörter mit Strich, und unter 16,5 `rem` stehen Fußbereich, Schritte und Bildpaare einspaltig.
- Fehler im Formular stehen bei langen Auswahlen über den Tasten. `springeZumFehler` holt Frage und Meldung zusammen ins Bild.
- Das Menü auf dem Handy öffnet der Browser selbst (`command` und `commandfor`), auch bevor das Skript geladen ist.

## Sicherheit und Datenschutz

- `next.config.ts` setzt die Content-Security-Policy und weitere Kopfzeilen.
- Keine Cookies, keine Statistik, keine fremden Schriften oder Karten. Die Website legt auch keine Einträge im Browser ab.
- Die Karte des Einsatzgebiets ist selbst gezeichnet (`Gebietskarte.tsx`).

## Deploy

Siehe `docs/deploy.md`.
