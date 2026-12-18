// Exports the EM Rice Traders logo as standalone outlined SVG + PNG files into public/brand,
// plus app icons (src/app/icon.svg, apple-icon.png, favicon.ico) and src/app/opengraph-image.png.
// Run with: node scripts/export-brand.mjs
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public", "brand");
const appDir = path.join(root, "src", "app");
fs.mkdirSync(out, { recursive: true });

// Outlined glyph paths extracted from Cormorant Garamond (600) & DM Sans (600)
const paths = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "brand-paths.json"), "utf8"));
const TITLE_PATH = paths.title.d;
const TAG_PATH = paths.tag.d;
const TITLE_CENTER_PATH = paths.titleCenter.d;
const TAG_CENTER_PATH = paths.tagCenter.d;

const tones = {
  green: { bg: "#1f3d2b", grain: "#d3a24e", letter: "#f6f1e6" },
  ivory: { bg: "#f6f1e6", grain: "#b8862b", letter: "#1f3d2b" },
  gold: { bg: "#d3a24e", grain: "#1f3d2b", letter: "#1f3d2b" },
  mono: { bg: "none", grain: "#1f3d2b", letter: "#1f3d2b" },
};

const MONOGRAM = `<path d="M31 43.5 H53.5 V48.2 L51.5 48.2 C50.6 46.2 49.3 45.4 46.8 45.4 H38.8 V57.8 H45.8 C47.7 57.8 48.6 57.1 49.1 55.4 H50.7 V62.6 H49.1 C48.6 60.9 47.7 60.2 45.8 60.2 H38.8 V74.4 H47.4 C50 74.4 51.5 73.4 52.5 71.1 H54.4 L53.8 76.5 H31 V74.8 C33.5 74.6 34.3 73.8 34.3 71.4 V48.6 C34.3 46.2 33.5 45.4 31 45.2 Z"/><path d="M57.5 43.5 H64.2 L72.6 67.6 L80.9 43.5 H87.6 V45.2 C85.2 45.4 84.4 46.2 84.4 48.6 V71.4 C84.4 73.8 85.2 74.6 87.6 74.8 V76.5 H76.8 V74.8 C79.2 74.6 80 73.8 80 71.4 V50.3 L71.7 74.4 H70.2 L61.9 50.3 V71.4 C61.9 73.8 62.7 74.6 65.1 74.8 V76.5 H57.5 V74.8 C59.6 74.6 60.2 73.8 60.2 71.4 V48.6 C60.2 46.2 59.5 45.4 57.5 45.2 Z"/>`;

function markBody(tone, simplified = false) {
  const t = tones[tone];
  const isMono = tone === "mono";
  const disc = isMono
    ? `<circle cx="60" cy="60" r="56" fill="none" stroke="${t.grain}" stroke-width="2.4"/>`
    : `<circle cx="60" cy="60" r="56" fill="${t.bg}"/>`;

  if (simplified) {
    return `${disc}<circle cx="60" cy="60" r="48.5" fill="none" stroke="${t.grain}" stroke-width="1.8"/><g fill="${t.letter}">${MONOGRAM}</g>`;
  }

  return `${disc}<circle cx="60" cy="60" r="49" fill="none" stroke="${t.grain}" stroke-width="1.15" stroke-opacity="0.85"/><circle cx="60" cy="60" r="45.5" fill="none" stroke="${t.grain}" stroke-width="0.55" stroke-opacity="0.45"/><path d="M60 16.5 L62.6 20.5 L60 24.5 L57.4 20.5 Z" fill="${t.grain}"/><g fill="${t.grain}"><ellipse cx="47" cy="94" rx="3.4" ry="1.5" transform="rotate(24 47 94)"/><ellipse cx="39.5" cy="89" rx="3.2" ry="1.45" transform="rotate(38 39.5 89)"/><ellipse cx="33.5" cy="82.5" rx="2.9" ry="1.35" transform="rotate(52 33.5 82.5)"/><ellipse cx="73" cy="94" rx="3.4" ry="1.5" transform="rotate(-24 73 94)"/><ellipse cx="80.5" cy="89" rx="3.2" ry="1.45" transform="rotate(-38 80.5 89)"/><ellipse cx="86.5" cy="82.5" rx="2.9" ry="1.35" transform="rotate(-52 86.5 82.5)"/><circle cx="60" cy="96.5" r="1.8"/></g><g fill="${t.letter}">${MONOGRAM}</g>`;
}

const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>\n`;

function lockup(mode) {
  const isLight = mode === "light";
  const isMono = mode === "mono";
  const name = isLight ? "#f6f1e6" : "#1f3d2b";
  const tag = isLight ? "#ddb163" : isMono ? "#1f3d2b" : "#8a6316";
  const markTone = isMono ? "mono" : isLight ? "ivory" : "green";
  return svg(
    466,
    120,
    `${markBody(markTone)}<path fill="${name}" d="${TITLE_PATH}"/><path fill="${tag}" d="${TAG_PATH}"/>`,
  );
}

function stackedLockup(mode) {
  const isLight = mode === "light";
  const isMono = mode === "mono";
  const name = isLight ? "#f6f1e6" : "#1f3d2b";
  const tag = isLight ? "#ddb163" : isMono ? "#1f3d2b" : "#8a6316";
  const markTone = isMono ? "mono" : isLight ? "ivory" : "green";
  return svg(
    400,
    252,
    `<g transform="translate(140 16)">${markBody(markTone)}</g><path fill="${name}" d="${TITLE_CENTER_PATH}"/><path fill="${tag}" d="${TAG_CENTER_PATH}"/>`,
  );
}

const files = {
  "em-mark.svg": svg(120, 120, markBody("green")),
  "em-mark-ivory.svg": svg(120, 120, markBody("ivory")),
  "em-mark-gold.svg": svg(120, 120, markBody("gold")),
  "em-mark-mono.svg": svg(120, 120, markBody("mono")),
  "em-logo.svg": lockup("dark"),
  "em-logo-light.svg": lockup("light"),
  "em-logo-mono.svg": lockup("mono"),
  "em-logo-stacked.svg": stackedLockup("dark"),
  "em-logo-stacked-light.svg": stackedLockup("light"),
  "em-logo-stacked-mono.svg": stackedLockup("mono"),
};
for (const [n, s] of Object.entries(files)) fs.writeFileSync(path.join(out, n), s);

const iconSvg = svg(120, 120, markBody("green", true));
fs.writeFileSync(path.join(appDir, "icon.svg"), iconSvg);

const chrome = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => fs.existsSync(p));

if (!chrome) {
  console.log("SVGs written. Chrome not found, so PNGs were skipped.");
  process.exit(0);
}

function renderHtmlToPng(htmlContent, w, h, outPng) {
  const html = path.join(out, "_tmp.html");
  fs.writeFileSync(html, htmlContent);
  execFileSync(chrome, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--default-background-color=00000000",
    "--force-device-scale-factor=1",
    `--window-size=${w},${h}`,
    `--screenshot=${outPng}`,
    pathToFileURL(html).href,
  ], { stdio: "ignore" });
  fs.rmSync(html);
}

const scale = 8;
for (const n of Object.keys(files)) {
  const s = files[n];
  const [, w, h] = s.match(/width="(\d+)" height="(\d+)"/).map(Number);
  renderHtmlToPng(
    `<!doctype html><html><body style="margin:0;background:transparent"><img src="${n}" style="display:block;width:${w * scale}px;height:${h * scale}px"></body></html>`,
    w * scale,
    h * scale,
    path.join(out, n.replace(".svg", ".png")),
  );
}

renderHtmlToPng(
  `<!doctype html><html><body style="margin:0;background:#1f3d2b;display:grid;place-items:center;width:180px;height:180px"><img src="em-mark.svg" style="display:block;width:156px;height:156px"></body></html>`,
  180,
  180,
  path.join(appDir, "apple-icon.png"),
);

const icoSizes = [16, 32, 48];
const icoPngs = icoSizes.map((sz) => {
  const tmpPng = path.join(out, `_fav_${sz}.png`);
  const dataUri = "data:image/svg+xml;base64," + Buffer.from(iconSvg).toString("base64");
  renderHtmlToPng(
    `<!doctype html><html><body style="margin:0;background:transparent"><img src="${dataUri}" style="display:block;width:${sz}px;height:${sz}px"></body></html>`,
    sz,
    sz,
    tmpPng,
  );
  const buf = fs.readFileSync(tmpPng);
  fs.rmSync(tmpPng);
  return { sz, buf };
});

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoPngs.length, 4);
let offset = 6 + icoPngs.length * 16;
const entries = icoPngs.map(({ sz, buf }) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sz === 256 ? 0 : sz, 0);
  e.writeUInt8(sz === 256 ? 0 : sz, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(buf.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += buf.length;
  return e;
});
fs.writeFileSync(path.join(appDir, "favicon.ico"), Buffer.concat([header, ...entries, ...icoPngs.map((x) => x.buf)]));

const heroPath = path.join(root, "public", "images", "hero-paddy-dawn.webp");
if (fs.existsSync(heroPath)) {
  const heroUri = "data:image/webp;base64," + fs.readFileSync(heroPath).toString("base64");
  const logoUri = "data:image/svg+xml;base64," + Buffer.from(files["em-logo.svg"]).toString("base64");
  renderHtmlToPng(
    `<!doctype html><html><body style="margin:0;width:1200px;height:630px;position:relative;overflow:hidden;background:#f6f1e6">
      <img src="${heroUri}" style="position:absolute;inset:0;width:1200px;height:520px;object-fit:cover;object-position:center 40%"/>
      <div style="position:absolute;left:0;right:0;bottom:0;height:260px;background:linear-gradient(to bottom,rgba(246,241,230,0) 0%,rgba(246,241,230,0.92) 48%,#f6f1e6 78%)"></div>
      <div style="position:absolute;left:64px;right:64px;bottom:34px;display:flex;align-items:center;justify-content:space-between">
        <img src="${logoUri}" style="height:96px;width:auto"/>
        <div style="width:120px;height:2px;background:#d3a24e;opacity:0.8"></div>
      </div>
    </body></html>`,
    1200,
    630,
    path.join(appDir, "opengraph-image.png"),
  );
}

console.log("Brand files, icons, and opengraph-image.png written.");
