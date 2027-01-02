/**
 * Meldet neue, geänderte und entfernte Seiten an IndexNow.
 * Das nutzen Bing und andere Suchmaschinen, Google nicht. Auch Microsoft Copilot sucht über Bing.
 *
 * Aufruf am Ende von ops/deploy.sh. Ein Fehler hier stört den Deploy nie.
 * Der Schlüssel ist nicht geheim. Er liegt absichtlich öffentlich in public/ und zeigt, dass die Meldung von uns kommt.
 * Was schon gemeldet ist, steht im Datenordner in indexnow.json. Verschickt werden nur Adressen aus der Sitemap.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";

const KEY = "a07dfea6436a801c5a566830ec093d3a";
const HOST = "www.saubermatik-reinigung.de";
const SITEMAP = process.env.INDEXNOW_SITEMAP || "http://127.0.0.1:3000/sitemap.xml";
const ZIEL = process.env.INDEXNOW_URL || "https://api.indexnow.org/indexnow";
const ORDNER = process.env.LEAD_DATA_DIR?.trim() || path.join(homedir(), "saubermatik-daten");
const DATEI = path.join(ORDNER, "indexnow.json");

const antwort = await fetch(SITEMAP, { signal: AbortSignal.timeout(10_000) });
if (!antwort.ok) throw new Error(`Sitemap antwortet mit ${antwort.status}`);
const eintraege = [...(await antwort.text()).matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)];
const jetzt = Object.fromEntries(eintraege.map(([, adresse, stand]) => [adresse, stand]));
if (!Object.keys(jetzt).length) throw new Error("Sitemap ist leer");
if (Object.keys(jetzt).some((adresse) => new URL(adresse).host !== HOST)) throw new Error(`Sitemap nennt eine andere Adresse als ${HOST}`);

const vorher = JSON.parse(await readFile(DATEI, "utf8").catch(() => "{}"));
const urlList = [...new Set([...Object.keys(jetzt), ...Object.keys(vorher)])].filter((adresse) => jetzt[adresse] !== vorher[adresse]);
if (!urlList.length) {
  console.log("IndexNow: nichts Neues");
  process.exit(0);
}

const meldung = await fetch(ZIEL, {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  signal: AbortSignal.timeout(15_000),
});
// 200: angenommen. 202: angenommen, der Schlüssel wird noch geprüft.
if (meldung.status !== 200 && meldung.status !== 202) throw new Error(`IndexNow antwortet mit ${meldung.status}`);

await mkdir(ORDNER, { recursive: true, mode: 0o700 });
await writeFile(DATEI, JSON.stringify(jetzt, null, 1), { mode: 0o600 });
console.log(`IndexNow: ${urlList.length} Seiten gemeldet`);
