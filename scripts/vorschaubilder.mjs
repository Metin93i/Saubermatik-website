/**
 * Baut die Vorschaubilder für geteilte Links (WhatsApp, LinkedIn, Google) in public/og.
 *
 * Aufruf:  node scripts/vorschaubilder.mjs [name …]
 * Ohne Namen entstehen alle Bilder neu. Der Name ist „modell-“ und die Kennung aus lib/config/modelle.ts, zum Beispiel „modell-raffstore“.
 * Braucht Playwright. In Claude-Sitzungen ist es schon da.
 */
import { createRequire } from "node:module";
import { mkdir, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/og");
const SIZE = { width: 1200, height: 630 };

/** Fotos, die eine Seite im Kopf zeigt. Der Name passt zu lib/config/photos.ts. */
const FOTOS = {
  "foto-glasfassade": { datei: "einsatz-glasfassade-hoehe.jpg", position: "50% 96%" },
  "foto-gruenpflege": { datei: "einsatz-gruenanlagenpflege.jpg", position: "50% 47%" },
  "foto-glasStange": { datei: "einsatz-glas-stange.jpg", position: "50% 40%" },
  "foto-raffstoreEinsatz": { datei: "einsatz-raffstore-im-einsatz.jpg", position: "50% 30%" },
};

/** Hier säße die Person sonst am Bildrand. */
const MODELL_POSITION = { "modell-fenster": "50% 88%" };

const data = async (file, type) => `data:${type};base64,${(await readFile(path.join(ROOT, file))).toString("base64")}`;

const [schrift, logo] = await Promise.all([
  data("app/fonts/archivo-var.woff2", "font/woff2"),
  data("public/logo.svg", "image/svg+xml"),
]);

const css = `
  @font-face { font-family: Archivo; src: url(${schrift}) format("woff2"); font-weight: 400 800; font-stretch: 80% 125%; }
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #d9ded8; color: #0e0f10; font-family: Archivo; }
  .logo { position: absolute; left: 60px; top: 52px; width: 330px; }
  .adresse { position: absolute; left: 60px; bottom: 50px; font-size: 26px; font-weight: 500; }
  h1 { position: absolute; left: 60px; top: 190px; font-size: 42px; line-height: 1.12; font-weight: 700; font-stretch: 125%; letter-spacing: -0.02em; }
  .haus { position: absolute; right: -290px; top: -20px; height: 690px; mask-image: linear-gradient(to right, transparent 2%, #000 14%); }
  .voll { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .schild { position: absolute; left: 0; bottom: 0; padding: 34px 48px 30px 60px; background: #fff; }
  .schild--oben { bottom: auto; top: 0; }
  .schild img { display: block; width: 300px; }
`;

/** Bei Modellen steht das Logo oben, dort ist nur Hintergrund. Auf Fotos steht es unten. */
const schild = (lage = "") => `<div class="schild ${lage}"><img src="${logo}"></div>`;

/** Das Haus steht rechts. Nach links läuft das Bild weich in die Fläche mit Logo und Titel. */
const saubermatik = async () => `<img class="haus" src="${await data("public/3d/haus.webp", "image/webp")}">
  <img class="logo" src="${logo}">
  <h1>Gebäudereinigung<br>im Zollernalbkreis</h1>
  <p class="adresse">saubermatik-reinigung.de</p>`;

async function seite(name) {
  if (name === "saubermatik") return saubermatik();
  if (name in FOTOS) {
    const { datei, position } = FOTOS[name];
    return `<img class="voll" style="object-position:${position}" src="${await data(`public/images/${datei}`, "image/jpeg")}">${schild()}`;
  }
  return `<img class="voll" style="object-position:${MODELL_POSITION[name] ?? "50% 50%"}" src="${await data(`public/3d/${name.replace(/^modell-/, "")}.webp`, "image/webp")}">${schild("schild--oben")}`;
}

/** Diese beiden gehören zum Vergleich und stehen in keinem Seitenkopf. */
const OHNE_KOPF = ["vorher", "nachher"];
const modelle = (await readdir(path.join(ROOT, "public/3d"))).map((f) => path.parse(f).name).filter((n) => !OHNE_KOPF.includes(n));
const alle = ["saubermatik", ...modelle.map((n) => `modell-${n}`), ...Object.keys(FOTOS)];
const wahl = process.argv.length > 2 ? process.argv.slice(2) : alle;

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: SIZE });
for (const name of wahl) {
  await page.setContent(`<!doctype html><html lang="de"><style>${css}</style><body>${await seite(name)}</body></html>`);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
  await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: "jpeg", quality: 82 });
  console.log(`${name}.jpg`);
}
await browser.close();
