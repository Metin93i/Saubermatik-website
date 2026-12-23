/**
 * Baut die Standbilder der 3D-Modelle in public/3d.
 *
 * Aufruf:  npm run dev            (in einem zweiten Fenster laufen lassen)
 *          node scripts/standbilder.mjs [--base=http://localhost:3000] [kennung …]
 *          node scripts/bilder.mjs
 *
 * Ohne Kennung entstehen alle Standbilder neu. Die Kennungen und Bildgrößen stehen in components/three/scenes.ts.
 * Braucht Playwright. In Claude-Sitzungen ist es schon da.
 */
import { createRequire } from "node:module";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public/3d");

const args = process.argv.slice(2);
const base = args.find((a) => a.startsWith("--base="))?.slice(7) ?? "http://localhost:3000";
const gewollt = args.filter((a) => !a.startsWith("--"));
const verzeichnis = await readFile(path.join(ROOT, "components/three/scenes.ts"), "utf8");
const alle = [...verzeichnis.matchAll(/poster: "\/3d\/([a-z-]+)\.webp"/g)].map((treffer) => treffer[1]);
const kennungen = gewollt.length ? gewollt : alle;

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  for (const id of kennungen) {
    if (!alle.includes(id)) throw new Error(`Unbekannte Kennung „${id}“. Es gibt: ${alle.join(", ")}`);
    const seite = await browser.newPage({ viewport: { width: 1120, height: 700 }, deviceScaleFactor: 2 });
    await seite.goto(`${base}/modell/${id}?poster`, { waitUntil: "domcontentloaded" });
    const buehne = seite.locator("[data-modell-stage]");
    const [breite, hoehe] = await buehne.evaluate((el) => [Number(el.dataset.w), Number(el.dataset.h)]);
    await seite.setViewportSize({ width: breite / 2, height: hoehe / 2 });
    await seite.addStyleTag({
      content:
        "header, footer, nextjs-portal, [data-mobile-cta] { display: none !important } html, body, main { background: transparent !important; padding: 0 !important; margin: 0 !important }",
    });
    await seite.waitForFunction(() => window.__sceneReady === true, null, { timeout: 90_000 });
    await seite.waitForTimeout(700);
    const png = await seite.locator("canvas").screenshot({ omitBackground: true });
    await sharp(png).webp({ quality: 85, alphaQuality: 91, effort: 6 }).toFile(path.join(OUT, `${id}.webp`));
    console.log(`${id}: ${breite} × ${hoehe}`);
    await seite.close();
  }
} finally {
  await browser.close();
}
