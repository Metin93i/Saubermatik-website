/**
 * Verkleinert alle Bilder der Website auf feste Breiten und schreibt sie nach public/bild.
 *
 * Aufruf:  node scripts/bilder.mjs
 * Nach jeder Änderung an public/3d oder an einem Einsatzfoto ausführen und die Dateien mit einchecken.
 *
 * Warum nicht die Bildverkleinerung von Next.js? Sie rechnet erst beim ersten Besuch, das dauert Sekunden.
 * Außerdem blieb in Version 16.2.6 ein Bild für alle Besucher hängen, wenn jemand die Seite sofort wieder verließ.
 * Der Dateiname enthält eine Prüfsumme. So dürfen Browser die Bilder ein Jahr behalten.
 * Fertige Dateien rechnet das Skript nicht noch einmal. Der erste Lauf dauert etwa zwei Minuten.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/bild");
const LISTE = path.join(ROOT, "lib/config/bilder.json");

/** `webp` ist nur der Ersatz für alte Browser ohne AVIF, daher reicht eine Breite. */
const MODELLE = { avif: [640, 960, 1280, 1680, 2240], webp: 1280, qualitaet: 58 };
const FOTOS = { avif: [480, 768, 1600], webp: 1024, qualitaet: 56 };

const modelle = (await readdir(path.join(ROOT, "public/3d"))).filter((f) => f.endsWith(".webp")).sort().map((f) => ({ src: `/3d/${f}`, ...MODELLE }));
/** `schnitt` zeigt nur einen Teil des Fotos. Das Original in public/images bleibt, wie es ist. */
const fotos = [
  { datei: "einsatz-fensterreinigung-hero.jpg", schnitt: { left: 0, top: 140, width: 512, height: 800 } },
  { datei: "einsatz-glasfassade-hoehe.jpg" },
  { datei: "einsatz-gruenanlagenpflege.jpg" },
  { datei: "einsatz-raffstore-im-einsatz.jpg" },
  { datei: "einsatz-raffstore-lamellen.jpg" },
  { datei: "einsatz-raffstore-buero.jpg" },
  { datei: "einsatz-raffstore-tropfen.jpg" },
  { datei: "einsatz-raffstore-flechten.jpg" },
  { datei: "einsatz-glas-stange.jpg" },
  { datei: "einsatz-rasenpflege.jpg" },
].map(({ datei, schnitt }) => ({ src: `/images/${datei}`, schnitt, ...FOTOS }));
/** Bildschirmfotos aus dem Portal, nur mit erfundenen Daten. Höhere Qualität, damit die Schrift scharf bleibt. */
const portal = ["portal-qr-meldung-handy", "portal-meldungsliste-handy", "portal-meldung-detail-handy", "portal-meldungsliste-rechner"].map((n) => ({
  src: `/images/${n}.png`,
  ...FOTOS,
  qualitaet: 70,
}));
/** Mit KI erstellte Bilder für den Film oben auf der Startseite. Im Film steht der Hinweis dazu. */
const ki = ["ki-buero", "ki-fenster", "ki-garten", "ki-winter", "ki-treppe", "ki-grund", "ki-bau", "ki-modell"].map((n) => ({
  src: `/images/${n}.jpg`,
  avif: [640, 960, 1280],
  webp: 1280,
  qualitaet: 58,
}));

await mkdir(OUT, { recursive: true });
const vorhanden = new Set(await readdir(OUT));
const gebraucht = new Set();

/** Schreibt eine Datei, wenn es sie noch nicht gibt. */
async function sichern(datei, bild) {
  gebraucht.add(datei);
  if (!vorhanden.has(datei)) await bild().toFile(path.join(OUT, datei));
}

const liste = {};
for (const { src, schnitt, avif, webp, qualitaet } of [...modelle, ...fotos, ...portal, ...ki]) {
  const original = await readFile(path.join(ROOT, "public", src));
  const quelle = schnitt ? await sharp(original).extract(schnitt).png().toBuffer() : original;
  const { width, height } = await sharp(quelle).metadata();
  const summe = createHash("sha256").update(original);
  if (schnitt) summe.update(JSON.stringify(schnitt));
  const name = `${path.parse(src).name}-${summe.digest("hex").slice(0, 8)}`;
  const breiten = [...new Set(avif.map((b) => Math.min(b, width)))];
  const ersatz = Math.min(webp, width);
  await Promise.all([
    ...breiten.map((b) => sichern(`${name}-${b}.avif`, () => sharp(quelle).resize(b).avif({ quality: qualitaet, effort: 5 }))),
    sichern(`${name}-${ersatz}.webp`, () => sharp(quelle).resize(ersatz).webp({ quality: 78, alphaQuality: 88, effort: 6 })),
  ]);
  liste[src] = { name, width, height, avif: breiten, webp: ersatz };
}
// Alte Größen löschen, die zu keinem Bild mehr gehören.
const alt = [...vorhanden].filter((datei) => !gebraucht.has(datei));
await Promise.all(alt.map((datei) => rm(path.join(OUT, datei))));
await writeFile(LISTE, `${JSON.stringify(liste, null, 2)}\n`);
console.log(`${Object.keys(liste).length} Bilder, ${gebraucht.size} Dateien, ${alt.length} alte gelöscht`);
