#!/usr/bin/env node
// Maakt van een cedapress-HTML-deck één deelbaar bestand dat zonder netwerk werkt: npuls/web/npuls.css, alle lokale
// afbeeldingen (assetpakket via npuls/, eigen afbeeldingen), Font Awesome (css + alleen fa-solid-900 en fa-regular-400
// als woff2), GSAP (inline script) en Plus Jakarta Sans 400 en 600 (OFL, woff2) worden ingebakken. General Sans en Cooper Light
// blijven buiten het bestand (licentie; General Sans alleen via local(), Georgia als fallback voor Cooper). Mentimeter-embeds blijven online (waarschuwing).
// Web-bestanden komen bij het bundelen van de CDN's en worden bewaard in een cache (env CEDAPRESS_WEB_CACHE, standaard
// ~/.cache/ceda/cedapress-web), zodat bundelen daarna ook zonder netwerk werkt.
// Een lokale verwijzing zonder bestand (bv. npuls/ zonder prepare.mjs) is een fout: exit 1, er wordt niets geschreven.
// De jsDelivr-terugval uit de frame blijft in het bestand maar doet niets: de css zit erin, dus er komt geen verzoek.
// Na het bundelen draait de offline-test (qa.mjs --offline); --no-test slaat die over. Exit 1 bij een extern verzoek.
// Gebruik: node <cedapress>/renderers/html/bundle.mjs presentaties/YYMMDD_onderwerp/YYMMDD_onderwerp.html [uit.html] [--no-test]
// Standaard naar <deckmap>/exports/<naam>.html (niet in git; delen via SharePoint).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve, basename, extname, join } from 'node:path';
import { createHash } from 'node:crypto';
import { homedir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const argv = process.argv.slice(2);
const noTest = argv.includes('--no-test');
const [file, outArg] = argv.filter((a) => !a.startsWith('--'));
if (!file) { console.error('Gebruik: node bundle.mjs <deck.html> [uit.html] [--no-test]'); process.exit(2); }
const name = basename(file, '.html');
const base = dirname(resolve(file));
const outFile = resolve(outArg || join(base, 'exports', `${name}.html`));
const mime = { '.otf': 'font/otf', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.woff': 'font/woff',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };

// ---- web-bestanden (CDN) met cache -------------------------------------------------------------------------
const cacheDir = process.env.CEDAPRESS_WEB_CACHE || join(homedir(), '.cache', 'ceda', 'cedapress-web');
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'; // Fontshare levert woff2 alleen aan een browser
async function web(url) {
  mkdirSync(cacheDir, { recursive: true });
  const cached = join(cacheDir, createHash('sha256').update(url).digest('hex').slice(0, 24) + extname(new URL(url).pathname));
  if (existsSync(cached)) return readFileSync(cached);
  let buf;
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    buf = Buffer.from(await r.arrayBuffer());
  } catch (e) {
    console.error(`FOUT  ${url} niet op te halen (${e.message}) en niet in de cache ${cacheDir}: bundel één keer met netwerk`);
    process.exit(2);
  }
  writeFileSync(cached, buf);
  return buf;
}
const dataUri = (buf, type) => `data:${type};base64,${buf.toString('base64')}`;
// Font Awesome: de css zonder alle @font-face, plus alleen solid-900 en regular-400 (woff2, geen ttf, brands of v4compat).
async function fontAwesome(href) {
  const base = href.replace(/css\/all\.min\.css.*$/, '');
  let css = (await web(href)).toString('utf8').replace(/@font-face\s*\{[^}]*\}/g, '');
  const face = (weight, file) => `@font-face{font-family:"Font Awesome 6 Free";font-style:normal;font-weight:${weight};font-display:block;src:url(__FA${weight}__) format("woff2")}`;
  const solid = await web(`${base}webfonts/fa-solid-900.woff2`), regular = await web(`${base}webfonts/fa-regular-400.woff2`);
  bytes += solid.length + regular.length; n += 2;
  return css + face(900) .replace('__FA900__', dataUri(solid, 'font/woff2')) + face(400).replace('__FA400__', dataUri(regular, 'font/woff2'));
}
// Lettertypes in het gebundelde bestand. General Sans (ITF, FFL 2.0 art. 03) mag NIET ingebakken worden: insluiten mag alleen als het
// lettertype er niet uit te halen is, en dat geldt voor pdf en pptx, niet voor gedeelde html. Daarom: een @font-face die alleen
// local() probeert (wie General Sans geïnstalleerd heeft ziet het), en Plus Jakarta Sans (OFL) 400 en 600 ingebakken als vervanger
// (alleen latin en latin-ext). Let op: de Google-URL bevat puntkomma's, dus de patronen stoppen op de sluitende quote, niet op ';'.
const GENERAL_SANS_LOCAL = `@font-face{font-family:'General Sans';font-style:normal;font-weight:400;src:local('General Sans'),local('GeneralSans-Regular')}
@font-face{font-family:'General Sans';font-style:normal;font-weight:600;src:local('General Sans Semibold'),local('GeneralSans-Semibold'),local('General Sans')}
`;
async function jakarta(importUrl) {
  const css = (await web(importUrl)).toString('utf8');
  const byUrl = new Map();
  for (const m of css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*\{([^}]*)\}/g)) {
    const w = /font-weight:\s*(\d+)/.exec(m[2])?.[1];
    const u = /url\(['"]?([^'")]+\.woff2)['"]?\)/.exec(m[2])?.[1];
    const range = /unicode-range:\s*([^;]+);/.exec(m[2])?.[1];
    if (!u || !range || !['400', '600'].includes(w) || !['latin', 'latin-ext'].includes(m[1])) continue;
    const e = byUrl.get(u) || { weights: [], range };
    e.weights.push(Number(w));
    byUrl.set(u, e);
  }
  let out = '';
  for (const [u, e] of byUrl) { // variabel lettertype: één bestand voor 400 en 600 geeft één @font-face met gewichtsbereik
    const buf = await web(u);
    bytes += buf.length; n++;
    const weight = e.weights.length > 1 ? `${Math.min(...e.weights)} ${Math.max(...e.weights)}` : e.weights[0];
    out += `@font-face{font-family:'Plus Jakarta Sans';font-style:normal;font-weight:${weight};font-display:block;src:url(${dataUri(buf, 'font/woff2')}) format('woff2');unicode-range:${e.range}}\n`;
  }
  if (!out) { console.error('FOUT  geen Plus Jakarta Sans 400/600 (woff2) in de Google-css'); process.exit(2); }
  return GENERAL_SANS_LOCAL + out;
}
const imports = async (css) => {
  let res = '';
  const re = /@import\s+url\(\s*(['"]?)(https?:[^'")]*)\1\s*\)[^;]*;/g;
  let last = 0, m, done = false;
  while ((m = re.exec(css))) {
    res += css.slice(last, m.index);
    if (/fonts\.googleapis\.com/.test(m[2]) && !done) { res += await jakarta(m[2]); done = true; } // Fontshare-import vervalt
    last = re.lastIndex;
  }
  return res + css.slice(last);
};

let n = 0, bytes = 0;
const missing = new Set(); // lokale verwijzingen zonder bestand: bundelen mislukt (anders valt het deck stil kaal terug)
const inline = (text, from) => text.replace(
  /(\ssrc=["']|url\(["']?)(?!https?:|data:|#)([^"')\s][^"')]*)/g,
  (all, pre, path) => {
    const p = resolve(from, decodeURI(path));
    const type = mime[extname(p).toLowerCase()];
    if (!existsSync(p.replace(/[?#].*$/, ''))) { missing.add(path); return all; }
    if (!type) return all;
    const buf = readFileSync(p); n++; bytes += buf.length;
    return `${pre}data:${type};base64,${buf.toString('base64')}`;
  });
// lokale stylesheets (npuls/web/npuls.css) als <style> inbakken, url()'s relatief aan de css
async function replaceAsync(text, re, fn) {
  const parts = []; let last = 0, m;
  for (const mm of text.matchAll(re)) { parts.push(text.slice(last, mm.index), await fn(...mm)); last = mm.index + mm[0].length; }
  return parts.join('') + text.slice(last);
}
let withCss = await replaceAsync(readFileSync(file, 'utf8'),
  /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/g,
  async (all, href) => {
    if (/^https?:/.test(href)) {
      if (!/font-awesome/.test(href)) return all; // andere externe css blijft staan; de offline-test meldt hem
      return `<style>/* ${href} */\n${await fontAwesome(href)}\n</style>`;
    }
    const p = resolve(base, decodeURI(href));
    if (!existsSync(p)) { missing.add(href); return all; }
    return `<style>/* ${href} */\n${await imports(inline(readFileSync(p, 'utf8'), dirname(p)))}\n</style>`;
  });
// GSAP als inline script; </script> in de broncode wordt <\/script>
withCss = await replaceAsync(withCss, /<script\b[^>]*\ssrc=["'](https?:[^"']*gsap[^"']*\.js)["'][^>]*>\s*<\/script>/g, async (all, src) => {
  const code = (await web(src)).toString('utf8').replace(/<\/script/gi, '<\\/script').replace(/\/\/# sourceMappingURL=.*$/m, '');
  n++; bytes += code.length;
  return `<script>/* ${src} */\n${code}\n</script>`;
});
const html = inline(withCss, base);
if (/menti(meter)?\.com/i.test(html.replace(/<!--[\s\S]*?-->/g, '')) && /MENTI\s*=\s*\{[^}]*https?:/.test(html))
  console.log('WAARSCHUWING  Mentimeter-embed blijft online: werkt niet zonder netwerk');

if (missing.size) {
  for (const m of missing) console.error(`FOUT  lokaal bestand ontbreekt: ${m}`);
  console.error(`${missing.size} ontbrekend(e) bestand(en), niets geschreven: draai eerst prepare.mjs <deckmap>`);
  process.exit(1);
}
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, html);
console.log(`✓ ${n} bestanden ingebakken (${(bytes / 1024).toFixed(0)} kB) → ${outFile}`);
if (!noTest) {
  const qa = join(dirname(fileURLToPath(import.meta.url)), 'qa.mjs');
  const r = spawnSync(process.execPath, [qa, outFile, '--offline'], { stdio: 'inherit' });
  process.exit(r.status ?? 1);
}
