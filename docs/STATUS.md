# STATUS · saubermatik-website

Stand: **2027-01-01** · Branch `claude/sweet-dirac-cgtxav`

## Wo wir stehen

- Live ist noch die frühere Website (Stand 2026-11-27).
- Die neue Website ist fertig gebaut und liegt im Branch oben. Sie geht erst online, wenn der Inhaber den Pull Request annimmt.

## Was die neue Website enthält

- Oben auf der Startseite ein Film als Bildfolge, den das Scrollen vor und zurück spielt. Dazu das bewegte 3D-Modell auf der Raffstore-Seite. Alles andere sind Standbilder oder echte Fotos.
- 46 Seiten: zehn Leistungen, vier Zielgruppen, zehn Ortsseiten und zehn Ratgeber mit Quellen. Jede beginnt mit der Antwort und dem Firmennamen.
- SecureOps als kurzer Abschnitt auf der Startseite und als eigene Seite.
- Anfrage auf einer Seite mit Fotos, Rückruf und Bewerbung. Anfragen werden gespeichert und dann verschickt.
- Weiterleitungen für alle früheren Adressen.

## Geprüft am 2027-01-01

- Alle 46 Seiten in Chromium und in WebKitGTK (die Technik hinter Safari), schmal und breit: keine Fehler, nichts läuft über den Rand.
- 177 frühere Adressen leiten mit genau einem Schritt weiter. Keine kaputten Links innerhalb der Website.
- Anfrageformular in Chromium mit Fehlermeldungen bis zur Danke-Seite, ohne echten Mailversand.
- Firefox wurde zuletzt am 25.12.2026 geprüft, also vor dem neuen Aufbau der Startseite.
- Noch offen: echtes iPhone und Safari auf dem Mac, echter Versand über Resend, das bewegte 3D-Modell auf einem Gerät mit Grafikkarte in Firefox und Safari, die Quellenlinks.

## Vor dem Livegang

1. Pull Request ansehen und die Seite am Handy und am Rechner prüfen.
2. Jeden Quellenlink auf den Ratgebern und Ortsseiten einmal im Browser öffnen und mit dem Text vergleichen. Das ging in der Cloud-Sitzung nicht, dort waren fremde Seiten gesperrt.
3. Prüfen, ob `RESEND_API_KEY` und `LEAD_EMAIL_RECIPIENT` auf dem Server gesetzt sind (`.env.local`).
4. Die nginx-Grenze für Fotos ist seit 27.12. gesetzt (`client_max_body_size 10M`).
5. Pull Request annehmen. Der Deploy läuft danach von selbst. Er wird rot, wenn Anfragen nicht ankommen.
6. Eine Testanfrage mit fünf Fotos senden und die E-Mail prüfen.
7. `curl -sIL https://saubermatik-reinigung.de` und mit `www` prüfen. Die Weiterleitung darf keine Schleife geben.

## Nach dem Livegang

1. Die Bremse für Formulare aus `ops/nginx-template.conf` auf dem Server übernehmen.
2. Sitemap in der Google Search Console und in den Bing Webmaster Tools einreichen.
3. Google-Unternehmensprofil auf gleichen Namen, gleiche Adresse und gleiche Telefonnummer prüfen.
4. Auf dem Server `pm2 list` ansehen. Steht bei `saubermatik-web` eine hohe Zahl unter „↺“, starten Prozesse ständig neu. Mögliche Ursache: `ecosystem.config.js` startet `npm` mehrfach auf demselben Port 3000. Das war schon vor dem Umbau so und wurde nicht geändert.

## Offen

Fragen an den Inhaber stehen in `docs/AUDIT-WEBSEITE.md`, Abschnitt G.
