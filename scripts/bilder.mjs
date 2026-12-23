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
const fotos = ["einsatz-fensterreinigung-hero.jpg", "einsatz-glasfassade-hoehe.jpg", "einsatz-gruenanlagenpflege.jpg"].map((f) => ({ src: `/images/${f}`, ...FOTOS }));

await mkdir(OUT, { recursive: true });
const vorhanden = new Set(await readdir(OUT));
const gebraucht = new Set();

/** Schreibt eine Datei, wenn es sie noch nicht gibt. */
async function sichern(datei, bild) {
  gebraucht.add(datei);
  if (!vorhanden.has(datei)) await bild().toFile(path.join(OUT, datei));
}

const liste = {};
for (const { src, avif, webp, qualitaet } of [...modelle, ...fotos]) {
  const quelle = await readFile(path.join(ROOT, "public", src));
  const { width, height } = await sharp(quelle).metadata();
  const name = `${path.parse(src).name}-${createHash("sha256").update(quelle).digest("hex").slice(0, 8)}`;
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
