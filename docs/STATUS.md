# STATUS · saubermatik-website

Stand: **2026-12-25** · Branch `claude/sweet-dirac-cgtxav`

## Wo wir stehen

- Live ist noch die frühere Website (Stand 2026-11-27).
- Die neue Website ist fertig gebaut und liegt im Branch oben. Sie geht erst online, wenn der Inhaber den Pull Request annimmt.

## In diesem Schritt entstanden

- Neue Gestaltung für alle Seiten, ohne Emojis und ohne fremde Server.
- Zwei bewegte 3D-Modelle: Gebäude auf der Startseite, Raffstore auf der Raffstore-Seite.
- SecureOps als kurzer Abschnitt auf der Startseite und als eigene Seite mit Beispiel zum Ausprobieren.
- Neue Texte für 39 Seiten, davon sechs Ratgeber und sieben Orte mit geprüften Angaben.
- Anfrage in drei Schritten, Rückruf und Bewerbung. Das Formular fragt nur, was zur Leistung passt. Anfragen werden gespeichert und dann verschickt.
- Weiterleitungen für alle früheren Adressen.

## Geprüft am 2026-12-25

- Alle 39 Seiten in Firefox 162 und WebKitGTK (die Technik hinter Safari) bei vier Breiten: keine Fehler gefunden.
- Anfrage mit Foto, Rückruf, Bewerbung und Menü in beiden Browsern. E-Mails gingen an einen nachgestellten Versanddienst.
- Build und Formulare auch mit Node 24.
- Noch offen: echtes iPhone und Safari auf dem Mac, echter Versand über Resend, das bewegte 3D-Modell auf einem Gerät mit Grafikkarte in Firefox und Safari, die Quellenlinks.

## Vor dem Livegang

1. Pull Request ansehen und die Seite am Handy und am Rechner prüfen.
2. Jeden Quellenlink auf den Ratgebern und Ortsseiten einmal im Browser öffnen und mit dem Text vergleichen. Das ging in der Cloud-Sitzung nicht, dort waren fremde Seiten gesperrt.
3. Prüfen, ob `RESEND_API_KEY` und `LEAD_EMAIL_RECIPIENT` auf dem Server gesetzt sind (`.env.local`).
4. Vor dem Annehmen auf dem Server im Block der Website `client_max_body_size 10M;` setzen, dann `nginx -t && systemctl reload nginx`. Am 27.12. lehnte nginx Anfragen ab 1 MB mit 413 ab. Anfragen mit Fotos würden scheitern.
5. Pull Request annehmen. Der Deploy läuft danach von selbst. Er wird rot, wenn Anfragen nicht ankommen.
6. Eine Testanfrage mit fünf Fotos senden und die E-Mail prüfen.

## Nach dem Livegang

1. Die Bremse für Formulare aus `ops/nginx-template.conf` auf dem Server übernehmen.
2. Sitemap in der Google Search Console und in den Bing Webmaster Tools einreichen.
3. Google-Unternehmensprofil auf gleichen Namen, gleiche Adresse und gleiche Telefonnummer prüfen.
4. Auf dem Server `pm2 list` ansehen. Steht bei `saubermatik-web` eine hohe Zahl unter „↺“, starten Prozesse ständig neu. Mögliche Ursache: `ecosystem.config.js` startet `npm` mehrfach auf demselben Port 3000. Das war schon vor dem Umbau so und wurde nicht geändert.

## Offen

Fragen an den Inhaber stehen in `docs/AUDIT-WEBSEITE.md`, Abschnitt G.
