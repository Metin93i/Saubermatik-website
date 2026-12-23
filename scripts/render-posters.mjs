#!/usr/bin/env node
// Erzeugt die Standbilder der 3D-Modelle und legt sie in public/3d/ ab.
//
// Aufruf:  node scripts/render-posters.mjs [Adresse] [id,id,...]
// Beispiel: node scripts/render-posters.mjs http://localhost:3000 objekt,raffstore
//
// Voraussetzungen:
// 1. Die Seite läuft unter der Adresse (npm run dev oder npm run start).
// 2. Playwright mit Chromium ist auf dem Rechner vorhanden. In den Claude-Cloud-Sitzungen ist das so.
//    Playwright steht bewusst nicht in package.json. Die Seite selbst braucht es nicht.
//
// Ohne Liste werden alle Ansichten aus components/three/scenes.ts neu erzeugt.

import { mkdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const only = process.argv[3]?.split(",").filter(Boolean);

function load(name) {
  try {
    return require(name);
  } catch {
    console.error(`Das Paket "${name}" fehlt. Die Standbilder lassen sich ohne es nicht erzeugen.`);
    process.exit(1);
  }
}

const { chromium } = load("playwright");
const sharp = load("sharp");

const registry = readFileSync(path.join(root, "components/three/scenes.ts"), "utf8");
const all = [...registry.matchAll(/poster:\s*"\/3d\/([a-z0-9-]+)\.webp"/g)].map((m) => m[1]);
const ids = only ?? all;
const unknown = ids.filter((id) => !all.includes(id));
if (unknown.length > 0) {
  console.error(`Unbekannte Ansicht: ${unknown.join(", ")}. Bekannt sind: ${all.join(", ")}`);
  process.exit(1);
}

const outDir = path.join(root, "public/3d");
mkdirSync(outDir, { recursive: true });

// Ohne Grafikkarte rechnet Chromium die Bilder in Software. Das dauert etwas, das Ergebnis ist gleich.
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let failed = 0;

async function render(id) {
  const url = `${base}/modell/${id}?poster`;
  try {
    const html = await (await fetch(url)).text();
    const width = Number(html.match(/data-w="(\d+)"/)?.[1] ?? 1920);
    const height = Number(html.match(/data-h="(\d+)"/)?.[1] ?? 1600);

    const context = await browser.newContext({ viewport: { width: width / 2, height: height / 2 }, deviceScaleFactor: 2 });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(String(error).slice(0, 300)));
    await page.goto(url, { waitUntil: "load" });
    await page.addStyleTag({
      content:
        "body>*:not(main),header,footer,nextjs-portal{display:none!important}" +
        "html,body,main{background:transparent!important;padding:0!important;margin:0!important}" +
        "[data-modell-stage]{position:fixed!important;inset:0!important}",
    });
    await page.waitForFunction(() => window.__sceneReady === true, null, { timeout: 120000 });
    await page.waitForTimeout(500);
    const png = await page.locator("canvas").screenshot({ omitBackground: true });
    await context.close();

    const file = path.join(outDir, `${id}.webp`);
    const info = await sharp(png).webp({ quality: 84, alphaQuality: 90, effort: 6 }).toFile(file);
    console.log(`${id}: ${info.width}×${info.height}, ${Math.round(info.size / 1024)} KB${errors.length ? `, Fehler auf der Seite: ${errors.join(" | ")}` : ""}`);
  } catch (error) {
    failed += 1;
    console.error(`${id}: nicht erzeugt. ${String(error).slice(0, 300)}`);
  }
}

// Drei Ansichten gleichzeitig. Mehr bremst sich ohne Grafikkarte gegenseitig aus.
const queue = [...ids];
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let id = queue.shift(); id; id = queue.shift()) await render(id);
  }),
);

await browser.close();
process.exit(failed > 0 ? 1 : 0);
