# Saubermatik Website

Website der Saubermatik Gebäudereinigung aus Meßstetten: https://www.saubermatik-reinigung.de

Gebaut mit Next.js 16, React 19, TypeScript und Tailwind CSS 4. Die Schrift ist Archivo. Sie liegt im Projekt (`app/fonts`) und kommt vom eigenen Server.

## Starten

Voraussetzung ist Node.js ab Version 20.

```bash
npm ci
```

```bash
npm run dev
```

Danach ist die Seite unter http://localhost:3000 zu sehen. Ohne `.env.local` funktioniert alles außer dem Versand von E-Mails. Die Vorlage dafür ist `.env.example`.

## Prüfen

Diese zwei Befehle laufen auch in der automatischen Prüfung. Beide müssen fehlerfrei sein.

```bash
npm run lint
```

```bash
npm run build
```

## Wo finde ich was?

| Ich möchte … | Hier steht es |
|--------------|---------------|
| Texte ändern | `content/` |
| Telefon, Zeiten, Orte oder Leistungen ändern | `lib/config/` |
| Farben, Schrift und Regeln für die Gestaltung nachlesen | `AGENTS.md`, Abschnitt „Gestaltung“ |
| Technik, Anfrageweg, Suche und Bilder verstehen | `docs/architecture.md` |
| Sehen, was auf welcher Seite steht | `docs/AUDIT-WEBSEITE.md` |
| Den Weg auf den Server verstehen | `docs/deploy.md` |
| Sehen, was sich wann geändert hat | `docs/CHANGELOG.md` |

## Bilder

Nach einer Änderung an einem Foto oder an einem Standbild:

```bash
node scripts/bilder.mjs
```

Die neuen Dateien in `public/bild` gehören mit ins Repository. Standbilder der 3D-Modelle und Vorschaubilder für geteilte Links haben eigene Skripte, siehe `docs/architecture.md`.
