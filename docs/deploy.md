# Deploy — CI → VPS → Health → Rollback

Kurzüberblick, wie die Saubermatik-Website auf den Hostinger-VPS kommt.

## Ablauf-Kette

```
Push/Merge auf main
        ↓
   CI-Workflow („CI“)
   lint + build
        ↓ (nur bei conclusion == success)
   Deploy-Workflow („Deploy to Hostinger VPS“)
        ↓ SSH
   Server: git fetch/reset origin/main
        ↓
   ops/deploy.sh
        ├─ Stand sichern (.letzter-guter-stand)
        ├─ npm ci + npm run build
        ├─ pm2 reload saubermatik-web
        ├─ Health-Check http://127.0.0.1:3000/
        ├─ bei Erfolg → neue Seiten an Suchmaschinen melden (ops/indexnow.mjs)
        ├─ danach prüfen, ob Anfragen im Büro ankommen (/api/lead/status)
        └─ bei Misserfolg → Rollback + erneuter Health-Check
```

1. **CI grün auf `main`** — sonst startet kein Deploy.
2. **GitHub Actions SSH** — holt `origin/main` nach `/var/www/saubermatik-web`.
3. **`ops/deploy.sh`** — baut, lädt PM2 neu, prüft Port 3000 lokal.
4. **Health OK** → `DEPLOY OK auf <sha>`. Der Run bleibt grün, wenn auch Anfragen ankommen.
5. **Health Fail** → Rollback auf gespeicherten SHA, Build + PM2, Run wird **rot**.

## Regel: Skript nur im Repo ändern

**`ops/deploy.sh` NIEMALS direkt auf dem Server editieren** — nur über das GitHub-Repo.
Der Deploy-Workflow lädt zuerst den aktuellen `main` und führt danach das versionierte Skript aus. Manuelle Server-Edits werden beim nächsten Deploy überschrieben und sind nicht reviewbar.

## Roter Deploy-Run — was tun?

Die letzte Zeile im Protokoll sagt, was passiert ist.

| Situation | Bedeutung | Nächster Schritt |
|-----------|-----------|------------------|
| „WEBSITE IST ONLINE — ABER ANFRAGEN KOMMEN NICHT IM BÜRO AN“ | Die neue Seite läuft. Anfragen werden nur gespeichert, nicht verschickt | Grund steht in der Zeile darüber. Meist fehlt ein Wert in `.env.local`, siehe `.env.example`. Danach `pm2 reload saubermatik-web --update-env` |
| „BUILD FEHLGESCHLAGEN“ | PM2 wurde nicht neu geladen, der alte Prozess läuft weiter. Gebaut wird aber im Live-Ordner. Deshalb können Besuchern Dateien fehlen | Build-Log prüfen, zügig beheben, Fix auf Branch/PR |
| Health nach Deploy rot | Rollback wurde ausgeführt | Logs (`pm2 logs saubermatik-web`), Rollback-SHA prüfen, Ursache beheben |
| Auch nach Rollback rot | Live ggf. beeinträchtigt | Sofort auf dem VPS prüfen (PM2-Status, curl 127.0.0.1:3000) — kein Blind-Redeploy |

## Kommen Anfragen an?

`/api/lead/status` antwortet mit 200, wenn alles in Ordnung ist. Sonst kommt 503 und ein Satz mit dem Grund:

- E-Mail ist nicht eingerichtet.
- Der Ordner für Anfragen ist nicht beschreibbar.
- Eine Anfrage wartet seit mehr als 30 Minuten auf den Versand. Oft ist dann der Schlüssel von Resend ungültig.
- Eine gespeicherte Anfrage ist nicht lesbar. Sie liegt im Ordner `defekt`.

Die Adresse nennt keine Namen, Nummern oder Zahlen. Ein Überwachungsdienst kann sie regelmäßig abrufen und sich melden, sobald etwas nicht stimmt. Eingerichtet ist noch keiner.

## Neue Seiten melden (IndexNow)

Nach einem erfolgreichen Deploy liest `ops/indexnow.mjs` die Sitemap der laufenden Seite. Neue, geänderte und entfernte Adressen gehen an `api.indexnow.org`. Darüber erfahren Bing und weitere Suchmaschinen davon. Google nutzt diesen Weg nicht und liest die Sitemap selbst.

- Der Deploy kann daran nie scheitern. Klappt die Meldung nicht, versucht es der nächste Deploy.
- Es werden nur öffentliche Adressen der Website gesendet.
- Die Schlüsseldatei in `public/` ist absichtlich öffentlich. Sie beweist, dass die Meldung von uns kommt. Nicht löschen.
- Was schon gemeldet ist, steht in `indexnow.json`. Die Datei liegt in `~/saubermatik-daten` bei dem Benutzer, der den Deploy ausführt.

## Datenordner auf dem Server

Anfragen und Bewerbungen liegen auf dem Server in `/var/lib/saubermatik-web/daten`. Der Ordner gehört dem Benutzer `saubermatik-web`, unter dem die Website läuft, und ist Teil der täglichen Sicherung. Steht in `LEAD_DATA_DIR` ein anderer Ordner, gilt dieser. Gibt es beides nicht, nimmt die Website `~/saubermatik-daten` und legt den Ordner selbst an. Er enthält persönliche Daten. Er gehört nicht ins Repository und nicht in den Website-Ordner. Nach 180 Tagen löscht die Website die Einträge.

## Einmalig von Hand

`ops/nginx-template.conf` ist nur eine Vorlage. Der Deploy ändert nginx nicht. Die Bremse für Formulare (`limit_req`) wirkt erst, wenn jemand sie in die nginx-Datei auf dem Server übernimmt. Die Website hat zusätzlich eine eigene Bremse.

Details zu PM2/Nginx: `docs/devops_handbuch_fuer_einsteiger.md`.
