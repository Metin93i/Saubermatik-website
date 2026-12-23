# Architektur der Website

Stand: 2026-12-23. Beschreibt die Technik hinter der neuen Gestaltung. Was auf den Seiten steht, zeigt `docs/AUDIT-WEBSEITE.md`. Regeln für Farben, Schrift, 3D und Bewegung stehen in `AGENTS.md` unter „Gestaltung“.

## Kurz gesagt

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4.
- Alle Seiten entstehen beim Build als fertiges HTML. Dynamisch sind nur die Dankeseite und die Schnittstellen für Formulare.
- Texte liegen als Daten in `content/`. Die Bausteine in `components/` zeigen sie an.
- Die Seite lädt nichts von fremden Servern. Eine Content-Security-Policy sichert das ab.

## Ordner

| Ordner | Inhalt |
|--------|--------|
| `app/` | Adressen der Website. Eine Seitendatei holt nur den passenden Inhalt und gibt ihn an einen Baustein. |
| `content/` | Alle Texte: `leistungen/`, `branchen/`, `orte/`, `ratgeber/`, `seiten/` und die Startseite. |
| `components/ui/` | Bausteine für Unterseiten: Seitenkopf, Abschnitt, Schaufenster, Tabelle, Fragen, Karte. |
| `components/home/` | Startseite mit dem Rundgang am Gebäude. |
| `components/three/` | 3D-Modelle, Bühne und das Verzeichnis aller Ansichten (`scenes.ts`). |
| `components/anfrage/` | Formulare: Angebot, Rückruf, Bewerbung. |
| `components/secureops/` | Beispielansicht des Kundenportals zum Ausprobieren. |
| `lib/anfrage/` | Prüfen, Speichern und Verschicken von Anfragen. |
| `lib/config/` | Stammdaten: Leistungen, Orte, Branchen, Telefon, Zeiten, Menü. |
| `lib/seo/` | Titel, strukturierte Daten, Seitenliste, Weiterleitungen. |
| `scripts/` | Werkzeuge für Bilder. Laufen nur von Hand. |
| `ops/` | Deploy, nginx-Vorlage, Meldung neuer Seiten an Suchmaschinen. |

## Aufbau einer Seite

Eine Unterseite ist ein Objekt vom Typ `PageContent` (`content/types.ts`): Titel, Beschreibung, H1, Einleitung, Abschnitte, Fragen und Abschluss. `components/ui/Inhaltsseite.tsx` macht daraus die Seite, `lib/seo/meta.ts` den Kopf für Suchmaschinen und `lib/seo/jsonld.ts` die strukturierten Daten.

Besonderheiten:

- Links im Text schreibt man als `[Text](/pfad)`.
- Hat eine Linkliste zu jedem Eintrag ein Bild, zeigt sie automatisch das Schaufenster (`Schaufenster.tsx`).
- `updatedAt` ist der echte Tag der letzten inhaltlichen Änderung. Er steht unten auf der Seite und in der Sitemap. Nie automatisch setzen.

### Rezepte

| Vorhaben | Schritte |
|----------|----------|
| Text ändern | Datei in `content/` ändern, `updatedAt` auf den Tag setzen. |
| Neuer Ratgeber | Datei in `content/ratgeber/` anlegen und in `index.ts` eintragen. Seite, Übersicht, Sitemap und llms.txt folgen von selbst. |
| Neuer Ort mit eigener Seite | In `lib/config/cities.ts` `page: true` setzen und einen Inhalt in `content/orte/` anlegen. Nur mit eigenen Tatsachen zum Ort, nie als Kopie. |
| Adresse einer Seite ändern | Alte Adresse in `lib/seo/redirects.ts` eintragen. Dort nichts löschen. |
| Foto tauschen | Foto in `public/images` ablegen, in `lib/config/photos.ts` eintragen, `node scripts/bilder.mjs` ausführen. |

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
```

- **Eine Schnittstelle für alles:** `app/api/lead/route.ts`. Das Feld `art` unterscheidet `anfrage`, `rueckruf` und `bewerbung`.
- **Erst speichern, dann verschicken.** Fällt der Mailversand aus, geht keine Anfrage verloren.
- **Ablage:** Ordner aus `LEAD_DATA_DIR`, sonst `~/saubermatik-daten`. Unterordner `versand`, `offen`, `gesendet` und `dateien`. Löschung nach 180 Tagen (`AUFBEWAHRUNG_TAGE` in `lib/anfrage/felder.ts`). Die Zahl steht auch in der Datenschutzerklärung.
- **Ohne JavaScript** funktionieren die Formulare ebenfalls. Dann antwortet der Server mit einer eigenen Seite.
- **Schutz:** Nur Sendungen von der eigenen Seite, höchstens 8 je IP-Adresse in 10 Minuten, höchstens 3 Bestätigungen je Empfänger und Tag. Dateien werden am Inhalt erkannt, nicht am Namen. Verdächtige Anfragen werden markiert, nicht gelöscht. Sie bekommen keine Bestätigung.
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
| `scripts/standbilder.mjs` | Baut die Standbilder der 3D-Modelle (`public/3d`). Braucht `npm run dev` und Playwright. | Nach einer Änderung am Modell |
| `scripts/bilder.mjs` | Rechnet alle Bilder auf feste Breiten (`public/bild`, `lib/config/bilder.json`). | Nach jeder Änderung an `public/3d` oder an einem Foto |
| `scripts/vorschaubilder.mjs` | Baut die Vorschaubilder für geteilte Links (`public/og`). Braucht Playwright. | Nach einer Änderung an Motiven oder Logo |

Alle erzeugten Dateien gehören mit ins Repository. Auf dem Server läuft keines dieser Skripte.

## 3D

- `components/three/scenes.ts` ist das Verzeichnis aller Ansichten mit Standbild, Format und Bildbeschreibung.
- `SceneFrame.tsx` zeigt immer zuerst das Standbild. Das bewegte Modell lädt erst, wenn es sichtbar ist und das Gerät es schafft.
- Kein bewegtes Modell bei „weniger Bewegung“, Datensparmodus, sehr langsamem Netz, zwei oder weniger Prozessorkernen oder ohne WebGL 2.
- Der Pausenknopf am Modell gilt für alle Modelle der Seite.
- `three` und `@react-three/fiber` laden nur auf der Startseite und auf der Raffstore-Seite.
- `/modell/<kennung>?poster` zeigt eine Ansicht einzeln. Diese Adresse gibt es nur beim Entwickeln.

## Sicherheit und Datenschutz

- `next.config.ts` setzt die Content-Security-Policy und weitere Kopfzeilen.
- Keine Cookies, keine Statistik, keine fremden Schriften oder Karten. Im Browser liegt nur ein Eintrag: ob das 3D-Modell angehalten ist (`sm-3d-pause`, bis zum Schließen des Tabs).
- Die Karte des Einsatzgebiets ist selbst gezeichnet (`Gebietskarte.tsx`).

## Deploy

Siehe `docs/deploy.md`.
