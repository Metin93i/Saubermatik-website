# Agenten-Regeln · saubermatik-website

## Stack

- **Next.js 16.5.3** (App Router), **React 19**, **TypeScript 5**, **Tailwind CSS 4**, **npm**
- 3D: fertige Bilder von Modellen (`lib/config/modelle.ts`), kein 3D im Browser
- Deploy: Hostinger-VPS, PM2-App **`saubermatik-web`** auf Port **3000**
  (siehe `ecosystem.config.js`, `.github/workflows/deploy.yml`)
- Next.js 16 weicht von älterem Wissen ab — bei Unklarheit
  `node_modules/next/dist/docs/` lesen und Deprecations beachten

## Ground Truth

| Quelle | Rolle |
|--------|--------|
| `docs/AUDIT-WEBSEITE.md` | **IST**-Zustand. Bei Widerspruch zum Code: Audit nachführen. |
| `docs/architecture.md` | Technik: Aufbau, Anfrageweg, Suche, Bilder, 3D. |
| `docs/CHANGELOG.md` | **1 Zeile pro Schritt** (Pflicht): `YYYY-MM-DD · thema · Kurzbeschreibung` |

## Arbeitsregeln

1. **Nur beauftragter Scope** — nichts „nebenbei“ erweitern.
2. **Branch + PR** — jede Änderung entsteht auf einem Arbeits-Branch; PR öffnen.
3. **NIEMALS self-merge.**
4. **NIEMALS direkt auf `main` committen** — auch nicht lokal; immer Arbeits-Branch.
5. **NIEMALS Scope erweitern** ohne ausdrücklichen Auftrag.
6. Unklares als **TODO** melden statt raten oder „mitzudenken“.
7. Abschluss-Output im **Teil-B-Format**:
   - `STATUS` / `GEBAUT` / `DATEIEN` / `ENTSCHEIDUNGEN`
   - `OFFEN-TODO-UNKLAR` / `FEHLER-WARNUNGEN` / `NÄCHSTER SCHRITT`
8. Deploy-Logik lebt in `ops/deploy.sh` (versioniert) — Server-Dateien nie manuell ändern.

## Inhalts-Regeln

- Firmenname ist **„Saubermatik Reinigungsservice“**, nie „Gebäudereinigung“ als Name.
- In Werbetexten kein Name des Inhabers und kein „Inhaber“. Impressum, Datenschutz und Mail-Signatur behalten den Namen.
- Keine Aussagen über Ansprechpartner, feste Personen oder „kein Callcenter“ (Stand 01.01.2027).
- Keine „kostenlose Besichtigung“ versprechen (Kundengewinnung, 02.01.2027). Der Weg ist: Fotos und ungefähre Größe schicken, fehlt etwas, fragen wir nach, dann kommt das kostenlose Angebot.
- Nicht mit DIN EN 13549 werben. Die Norm darf nur neutral in Ratgebern stehen.
- Winterdienst nicht bewerben (Wunsch des Inhabers, 01.01.2027). Er hat eine eigene Seite und steht in den Listen am Ende. In Bildern und Beispielen steht stattdessen Grünpflege.
- Alle Leistungen gleichwertig. Unterhaltsreinigung steht zuerst. Raffstore ist keine Spezialität. Bei Fassade keine große Erfahrung behaupten.
- Portal-Bilder nur mit erfundenen Daten.

- Keine erfundenen Bewertungen, Sterne, Zahlen oder Testimonials.
- Marktpreise nur mit Quelle und mit dem Satz, dass es kein Preis von Saubermatik ist.
- Jede Seite beantwortet im ersten Satz, worum es geht. Dort steht der volle Firmenname oder die Antwort auf die Frage im Titel. Der Einstieg hat höchstens etwa 220 Zeichen, bei Ratgebern 350.
- JSON-LD nur für sichtbar Vorhandenes und Wahres (keine Fake-`aggregateRating`).
- Firmenspezifische Angaben (Preise, interne Daten) als **`[INTERN]`**-Platzhalter lassen.

## Bild-Fallback

Existiert für eine Stelle **kein echtes Bild**, wird **kein Bildbereich** gerendert.

Verboten im sichtbaren Frontend: leere Farb-/Deko-Flächen, rotierte Panels, gestrichelte Rahmen, graue Boxen, Texte wie „Bild folgt“, „TODO“, „folgt in Kürze“.

Das Layout muss ohne Bild vollständig aussehen: Sektion einspaltig bzw. Text über die volle Inhaltsbreite. TODO-Vermerke gehören ausschließlich in Code-Kommentare oder `docs/`, nie ins UI.

## Gestaltung

**Grundgedanke:** Eine seriöse Reinigungsfirma aus der Region. Ruhige Flächen, große klare Schrift, echte Fotos und realistische 3D-Modelle der Leistungen. **Orange zeigt, wo gearbeitet wird:** in den Modellen die Fläche, die Kleidung und das Werkzeug, auf der Seite die Kante des Abziehers.

**Vorgaben des Inhabers (2027-01-02):** Die Leistungen zeigen die 3D-Modelle von der Testseite vom 01.01.2027 mit demselben Motiv, Aufbau und Blickwinkel, aber sehr realistisch und nicht wie gezeichnet. Man erkennt sofort eine Reinigungsfirma. Echte eigene Fotos stehen weit vorn, auch auf der Startseite. Der orange Effekt beim Scrollen ist ausdrücklich erwünscht. Die Seite muss seriös wirken. Animationen sind erlaubt. Keine Emojis. SecureOps steht im Hintergrund, wird aber gut erklärt.

### Farben

Alle Werte stehen in `app/globals.css` im Block `@theme`. Die Farben von Tailwind sind abgeschaltet.

| Token | Wert | Rolle |
|-------|------|-------|
| `tinte` | `#0e0f10` | Text und Knopflinien |
| `papier` / `weiss` | `#f3f5f4` / `#ffffff` | Grundfläche / Wechselfläche |
| `stein` | `#e6e8e5` | Hinweisfläche |
| `grau` | `#4d5552` | Nebentext auf hell |
| `linie` / `rand` | `#d2d8d5` / `#7d8683` | Trennlinien / Rahmen von Feldern |
| `kohle` / `kohle-text` | `#161615` / `#b9bfbc` | Dunkle Flächen / Nebentext darauf |
| `orange` / `orange-tief` | `#f47920` / `#e06a12` | Handlung und Arbeit / beim Überfahren |
| `ops` / `ops-papier` / `ops-tinte` | `#0066b3` / `#e8f1f8` / `#0d2745` | Nur SecureOps |
| `fehler` | `#b3261e` | Nur Fehler in Formularen |

- **Orange ist immer Fläche**, nie Schrift und nie eine dünne Linie auf hellem Grund. Auf Orange steht dunkle Schrift, nie weiße.
- **Blau gehört nur zu SecureOps.**
- Helle Schrift steht nur auf `kohle`, `ops` oder `ops-tinte`. Der Kontrast ist mindestens 4,5 zu 1.
- Keine zusammengesetzten Klassennamen mit Farben (`` `bg-${farbe}` ``). Tailwind entfernt sie beim Build.

### Schrift und Aufbau

- Eine Schrift: **Archivo**, selbst gehostet in `app/fonts`. Überschriften sind breit und kräftig, auf dem Handy schmaler. `type-kapitel` ist die größte Stufe unter dem H1, höchstens zweimal je Seite.
- Felder und Fotos im Text haben runde Ecken (`--radius-feld`). Bilder, die bis an den Rand laufen, haben keine.
- Die Seite bleibt immer hell (`color-scheme: only light`).
- Keine Großbuchstaben als Stilmittel. „Meßstetten“ würde sonst zu „MESSSTETTEN“.
- Keine kleinen Zeilen über Überschriften (Ausnahme laut Auftrag: die Ortszeile auf der Startseite), keine Symbole neben Leistungen, keine Pfeile hinter Links, keine gleichförmigen Kartenraster.
- Überschrift links, Inhalt rechts. Im Seitenkopf steht der Text links und ein Bildfenster rechts.
- Startseite unter dem Film: zuerst echte Fotos als Band, dann die Leistungen als Felder in verschiedenen Größen mit den 3D-Modellen, „Vorher und nachher“, „Privat oder Betrieb“, drei Schritte mit großen Ziffern, ein dunkles Kurzprofil mit Foto, SecureOps, Karte, Fragen. Große Ziffern gibt es nur dort.
- Jede Seite endet mit dem orangen Abschluss (`Abschluss.tsx`): links die Frage, rechts ein echtes Foto mit schräger Kante wie beim Abzieher. Steht dasselbe Foto schon oben, bekommt der Abschluss ein anderes oder keines.
- Lange Wörter dürfen in Überschriften nicht umbrechen. Nach einer Änderung an Größe oder Spalte bei 320, 1024 und 1920 Pixeln prüfen, zum Beispiel mit „Treppenhausreinigung“.
- Knöpfe kommen aus `components/ui/Button.tsx`. `orange` ist die eine Hauptaktion und heißt **„Angebot anfragen“**. Ausnahmen laut Auftrag vom 27.12.2026: Startseite und die Ortsseiten Rottweil, Balingen, Albstadt beginnen mit „Jetzt anrufen“, die Raffstore-Seite hat „Preis für meine Raffstore anfragen“.

### 3D und Bewegung

- **3D-Modelle** sind fertige Bilder, alle am selben Gebäude: weißer Putz, dunkle Rahmen, gläserner Treppenturm, warmes Licht, hellgrauer Grund. Vorlage ist das eigene 3D-Modell. Eine KI hat nur Material und Licht ergänzt. In jedem Bild arbeitet höchstens eine Person in oranger Arbeitskleidung, klein im Bild und nicht erkennbar. Orange ist die Stelle, um die es geht, zum Beispiel die Treppe, die Lamellen oder die Fassade. Keine Schrift, keine Logos, keine Automarken.
- Jedes große Modell trägt den Hinweis „3D-Modell, mit KI erstellt“ (`Hinweis3D.tsx`). Große Fotos ohne Bildzeile tragen „Echtes Foto von unserem Einsatz“ (`HinweisFoto`, gleiche Datei). Formulare bekommen kein Modell.
- **Orange beim Scrollen** (Wunsch des Inhabers, 02.01.2027): Die Fläche zieht sich schräg von links nach rechts auf und beim Hochscrollen zurück. Erlaubt am Seitenende, hinter Schritten, in den Feldern der Leistungen und im Vergleich „vorher und nachher“. Höchstens zwei große orange Flächen je Seite. Details in `docs/architecture.md`.
- **Bewegt** ist sonst nur der Film oben auf der Startseite und das kurze Video auf der Raffstore-Seite.
- Bewegung läuft über CSS, ohne Animationsbibliothek. Alles ist auch ohne Animation sichtbar und nur innerhalb von `prefers-reduced-motion: no-preference` bewegt.
- Titel und Hauptknopf erscheinen sofort. Die Seite übernimmt nie das Scrollen. Kein Modell bleibt beim Scrollen stehen (Wunsch des Inhabers, 28.12.2026). **Ausnahme** (Wunsch des Inhabers, 01.01.2027): der Film oben auf der Startseite. Seine Bühne bleibt stehen, und das normale Scrollen spielt ihn vor und zurück. Was länger als fünf Sekunden läuft, lässt sich anhalten.

### Bilder

- **Echte Fotos sind immer echt:** nur eigene Aufnahmen mit sachlicher Bildzeile. Keine Bilder aus Bilddatenbanken, keine mit KI veränderten oder erfundenen Einsatzfotos. Erkennbare Gesichter werden unkenntlich gemacht. Ein Kundengebäude, für das die Zustimmung offen ist, zeigen wir nicht (Gebäude mit dem roten Sockel).
- Mit KI erstellt sind nur zwei Dinge, beide auf Wunsch des Inhabers und beide mit sichtbarem Hinweis: der Film oben auf der Startseite und die 3D-Modelle. Sie stehen nie als Beleg für einen echten Auftrag. Der Film läuft als Bildfolge (`public/film`), nicht als Video, weil Videos beim Scrollen am iPhone ruckeln.
- Echte Fotos stehen als Band (`Fotoreihe.tsx`) direkt unter dem Seitenkopf, wenn sie zur Seite passen. Die Zeile „Echte Fotos von unseren Einsätzen“ gehört dazu. Gibt es zu einer Leistung kein passendes Foto, fehlt das Band.
- Neue oder geänderte Bilder: `node scripts/bilder.mjs` ausführen und die Dateien in `public/bild` mit einchecken. Mehr dazu in `docs/architecture.md`.

### Nach jeder Änderung an der Oberfläche

Sichtprüfung durch den Inhaber auf `/`, `/leistungen/raffstore-lamellenreinigung`, `/secureops` und `/kontakt`, am Handy und am Rechner.

## Keine fremden Server

Die Seite lädt nichts von anderen Anbietern: keine Schriften, Karten, Videos, Statistik oder Chats. Deshalb braucht sie kein Cookie-Banner. Die Regel ist in `next.config.ts` (Content-Security-Policy) technisch abgesichert und steht so in der Datenschutzerklärung. Wer das ändern will, braucht vorher einen Auftrag, einen neuen Abschnitt im Datenschutz und meist eine Einwilligung der Besucher.

## CI

- `.github/workflows/ci.yml`: PR (alle Branches) + Push auf `main`
  → `npm ci` → `npm run lint` → `npm run build` (hart, kein `continue-on-error`)
- Scripts exakt wie in `package.json`: `lint` / `build` — nicht umbenennen
- Deploy-Workflow (`.github/workflows/deploy.yml`) ist getrennt; nicht mit CI vermischen
