// Draws the share images (Open Graph, Twitter) in public/og/<lang>.jpg, 1200 × 630, one per language.
// Run after a build, from the repository: `npm run build && node scripts/og.mjs`. Needs Playwright.
// The headline is read from the built page, so the images follow the texts.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const root = resolve(".");
const LOCALES = ["fr", "en", "es", "de", "it", "pt", "nl", "pl", "tr", "ru", "ar", "hi", "zh", "ja", "ko"];
const file = (p) => pathToFileURL(resolve(root, p)).href;
const font = (p) => file(`node_modules/${p}`);

const page = (lang, dir, h1) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
@font-face{font-family:Atkinson;src:url(${font("@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2")});font-weight:200 800}
@font-face{font-family:Atkinson;src:url(${font("@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-ext-wght-normal.woff2")});font-weight:200 800;unicode-range:U+0100-024F,U+1E00-1EFF}
@font-face{font-family:Serif;font-style:italic;src:url(${font("@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2")})}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;background:#0a0f17;color:#e8ecf3;font-family:Atkinson,system-ui,sans-serif;position:relative}
.glow{position:absolute;inset:-200px -100px auto auto;width:900px;height:700px;background:radial-gradient(closest-side,rgba(122,92,255,.45),transparent);filter:blur(10px)}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:48px 48px}
.copy{position:absolute;top:64px;bottom:64px;left:72px;width:600px;display:flex;flex-direction:column}
.brand{direction:ltr;align-self:flex-start;display:flex;align-items:center;gap:16px;font-size:34px;font-weight:700}
.mark{width:56px;height:56px;border-radius:14px;background:#5a3fc8;display:grid;place-items:center}
h1{margin-top:auto;font-size:56px;line-height:1.08;font-weight:750;letter-spacing:-.02em}
h1 em{font-family:Serif,inherit;font-weight:400;color:#ab9dff}
html:is([lang=ja],[lang=zh-Hans],[lang=ko],[lang=ru],[lang=hi],[lang=ar]) h1 em{font-family:inherit;font-weight:750;font-style:normal}
.url{margin-top:28px;font-size:26px;color:#ab9dff;direction:ltr;align-self:flex-start}
.shot{position:absolute;top:110px;left:700px;width:760px;border-radius:14px;border:1px solid #33425a;box-shadow:0 40px 90px -20px rgba(0,0,0,.9),0 20px 80px -30px rgba(122,92,255,.6)}
</style></head><body><div class="grid"></div><div class="glow"></div>
<img class="shot" src="${file("public/screens/editeur-sombre.webp")}">
<div class="copy" dir="${dir}"><div class="brand"><div class="mark"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7l5 5-5 5M13 17h6"/></svg></div>Promptolog</div>
<h1>${h1}</h1><div class="url">promptolog.app</div></div></body></html>`;

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 } });
const tab = await ctx.newPage();
mkdirSync("public/og", { recursive: true });
for (const lang of LOCALES) {
  const html = readFileSync(`out/${lang}/index.html`, "utf8");
  const h1 = html.match(/<h1>(.*?)<\/h1>/s)[1];
  const htmlLang = html.match(/<html lang="([^"]+)"/)[1];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const tmp = resolve(root, `.og-${lang}.html`);
  writeFileSync(tmp, page(htmlLang, dir, h1));
  await tab.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
  await tab.evaluate(() => document.fonts.ready);
  // Long headlines (German, Hindi…) get a smaller size until they fit in four lines.
  await tab.evaluate(() => {
    const h = document.querySelector("h1");
    let size = 56;
    while (h.getBoundingClientRect().height > 4 * size * 1.08 + 2 && size > 36) h.style.fontSize = `${(size -= 2)}px`;
  });
  await tab.screenshot({ path: `public/og/${lang}.jpg`, type: "jpeg", quality: 86 });
  (await import("node:fs")).unlinkSync(tmp);
  console.log(lang);
}
await browser.close();
