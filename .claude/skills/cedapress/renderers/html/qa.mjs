#!/usr/bin/env node
// Visuele QA voor een cedapress-HTML-deck (overgenomen uit clanna): screenshot per slide op 1920×1080 én 1366×768,
// plus automatische detectie van overflow, ontbrekende fonts/afbeeldingen en
// tekst die over decoratie valt. Optioneel PDF-export.
//
// Gebruik:
//   node <cedapress>/renderers/html/qa.mjs presentaties/YYMMDD_onderwerp/YYMMDD_onderwerp.html [--pdf] [--out dir]
//   node <cedapress>/renderers/html/qa.mjs <gebundeld.html> --offline   # offline-test van een gebundeld bestand (bundle.mjs draait hem zelf)
// Standaard naar <deckmap>/exports/qa (en <deckmap>/exports/<naam>.pdf).
// Exit 1 als er fouten zijn.
import { requireDep } from '../lib/deps.mjs';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { resolve, basename, join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const file = args.find(a => !a.startsWith('--'));
if (!file) { console.error('Gebruik: node qa.mjs <deck.html> [--pdf] [--out dir]'); process.exit(2); }
const name = basename(file, '.html');
const outIdx = args.indexOf('--out');
const out = resolve(outIdx > -1 ? args[outIdx + 1] : join(dirname(resolve(file)), 'exports', 'qa'));
mkdirSync(out, { recursive: true });

// playwright uit de huidige map of uit cedapress/renderers/node_modules
let chromium;
try { ({ chromium } = requireDep('playwright-chromium')); }
catch (e) { console.error(e.message); process.exit(2); }

if (args.includes('--offline')) {
  // Offline-test: kopieer het bestand naar een lege map, open het zonder netwerk, blokkeer en log elk verzoek dat niet
  // file: of data: is, loop alle slides langs en controleer Font Awesome, Plus Jakarta Sans en GSAP en dat General Sans niet is ingebakken. Elk extern verzoek is een FOUT.
  const { mkdtempSync, copyFileSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const tmp = mkdtempSync(join(tmpdir(), 'cedapress-offline-'));
  const copy = join(tmp, basename(file));
  copyFileSync(resolve(file), copy);
  const blocked = [], pageErrors = [], errors = [];
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, offline: true });
  await context.route('**/*', (route) => {
    const u = route.request().url();
    if (u.startsWith('file:') || u.startsWith('data:')) return route.continue();
    blocked.push(u);
    return route.abort();
  });
  const page = await context.newPage();
  page.on('pageerror', (e) => pageErrors.push(e.message));
  await page.goto(pathToFileURL(copy).href);
  await page.evaluate(() => document.fonts.ready);
  const count = await page.evaluate(() => document.querySelectorAll('.slide').length);
  await page.keyboard.press('Home');
  for (let i = 1; i < count; i++) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(120); }
  const check = await page.evaluate(async () => {
    const loaded = async (spec, family) => {
      const faces = await document.fonts.load(spec);
      return faces.some((f) => f.family.replace(/["']/g, '') === family && f.status === 'loaded');
    };
    return {
      fa: (await loaded('900 1em "Font Awesome 6 Free"', 'Font Awesome 6 Free')) && (await loaded('400 1em "Font Awesome 6 Free"', 'Font Awesome 6 Free')),
      jakarta: (await loaded('400 1em "Plus Jakarta Sans"', 'Plus Jakarta Sans')) && (await loaded('600 1em "Plus Jakarta Sans"', 'Plus Jakarta Sans')),
      gsap: typeof window.gsap,
      icons: document.querySelectorAll('i.fa-solid, i.fa-regular').length,
      css: getComputedStyle(document.documentElement).getPropertyValue('--npuls-blauw').trim() !== '',
      kapot: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => (i.getAttribute('src') || '').slice(0, 60)),
    };
  });
  const rendered = await page.evaluate(() => { const el = document.querySelector('h1,h2'); return el ? getComputedStyle(el).fontFamily : ''; });
  for (const u of new Set(blocked)) errors.push(`extern verzoek: ${u}`);
  if (!check.fa) errors.push('Font Awesome (fa-solid-900 en fa-regular-400) is niet ingebakken of laadt niet');
  if (!check.css) errors.push('npuls.css is niet toegepast (custom property --npuls-blauw ontbreekt): deck zonder huisstijl, FOUT');
  if (check.kapot.length) errors.push(`${check.kapot.length} afbeelding(en) met naturalWidth 0: ${check.kapot.join(', ')}`);
  if (check.icons && !check.fa) errors.push(`${check.icons} iconen zonder Font Awesome`);
  if (!check.jakarta) errors.push('Plus Jakarta Sans 400 en 600 zijn niet ingebakken of laden niet');
  const generalEmbedded = [...readFileSync(copy, 'utf8').matchAll(/@font-face\s*\{[^}]*General Sans[^}]*\}/gi)].some((m) => /url\(/.test(m[0]));
  if (generalEmbedded) errors.push('General Sans is ingebakken (licentie ITF FFL 2.0 art. 03: niet in gedeelde html; alleen local())');
  if (check.gsap !== 'object') errors.push(`GSAP is niet ingebakken (typeof gsap = ${check.gsap})`);
  for (const e of pageErrors) errors.push(`scriptfout: ${e}`);
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
  console.log(`offline-test: ${count} slides, ${new Set(blocked).size} externe verzoeken, Font Awesome ${check.fa ? 'ok' : 'FOUT'}, Plus Jakarta Sans ${check.jakarta ? 'ok' : 'FOUT'}, General Sans ${generalEmbedded ? 'INGEBAKKEN' : 'niet ingebakken'}, gsap ${check.gsap}, npuls.css ${check.css ? 'ok' : 'FOUT'}, ${check.kapot.length} kapotte afbeeldingen`);
  for (const e of errors) console.log(`FOUT  ${e}`);
  if (!errors.length) console.log('✓ werkt zonder netwerk');
  process.exit(errors.length ? 1 : 0);
}

const url = pathToFileURL(resolve(file)).href;
const viewports = [{ w: 1920, h: 1080 }, { w: 1366, h: 768 }];
const browser = await chromium.launch();
const report = { deck: file, errors: [], warnings: [], shots: [] };

for (const vp of viewports) {
  const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h } });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);

  if (vp.w === 1920) {
    // welk font rendert de browser écht (CDP), niet wat de CSS vraagt
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    const { root } = await cdp.send('DOM.getDocument', { depth: -1, pierce: false });
    const rendered = async sel => {
      const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: sel });
      if (!nodeId) return null;
      const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
      return fonts.map(f => f.familyName).join(', ');
    };
    const head = await rendered('h1') ?? await rendered('h2');
    const serif = await rendered('.lede') ?? await rendered('.pull');
    if (head !== null && !/General Sans/i.test(head)) report.errors.push(`koppen renderen in "${head}", niet in General Sans (npuls/ ontbreekt, of geen internet: npuls/web/npuls.css laadt General Sans via Fontshare)`);
    // Cooper Light zit niet in het assetpakket (licentie): alleen als hij lokaal geïnstalleerd is. Daarom waarschuwing.
    if (serif !== null && (!/Cooper/i.test(serif) || /Black/i.test(serif))) report.warnings.push(`.lede/.pull rendert in "${serif}", niet in Cooper Light (niet lokaal geïnstalleerd?)`);
    await cdp.detach();
  }

  const count = await page.evaluate(() => document.querySelectorAll('.slide').length);
  await page.keyboard.press('Home');
  for (let n = 1; n <= count; n++) {
    if (n > 1) await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(650); // slide-transitie + balk-animatie
    const shot = join(out, `${String(n).padStart(2, '0')}_${vp.w}x${vp.h}.png`);
    await page.screenshot({ path: shot });
    report.shots.push(shot);

    const found = await page.evaluate(() => {
      const slide = document.querySelector('.slide.active');
      const navTop = document.querySelector('.nav').getBoundingClientRect().top;
      const W = innerWidth, H = innerHeight, res = { err: [], warn: [] };
      const label = el => {
        const t = (el.innerText || el.alt || '').trim().replace(/\s+/g, ' ').slice(0, 50);
        return `<${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''}> "${t}"`;
      };
      const content = [...slide.querySelectorAll('*')].filter(el =>
        !el.closest('.deco,.tegels,.vormen-duo,.golf,.cc') && !el.closest('svg') && el.getClientRects().length &&
        getComputedStyle(el).visibility !== 'hidden');
      // leaf-ish: elementen met eigen tekst, afbeeldingen, kaarten
      const leaves = content.filter(el =>
        el.tagName === 'IMG' || el.matches('.card,.step,.node,.chip,.menti-frame,table,.bars') ||
        [...el.childNodes].some(c => c.nodeType === 3 && c.textContent.trim()));
      for (const el of leaves) {
        const r = el.getBoundingClientRect();
        if (r.bottom > navTop + 2) res.err.push(`loopt onder de navigatiebalk (${Math.round(r.bottom - navTop)}px): ${label(el)}`);
        else if (r.right > W + 1 || r.left < -1) res.err.push(`valt buiten beeld horizontaal: ${label(el)}`);
      }
      // afgekapte tekst in containers met overflow:hidden (ellipsis bewust uitgezonderd)
      for (const el of content) {
        const cs = getComputedStyle(el);
        if (cs.overflow === 'hidden' && cs.textOverflow !== 'ellipsis' && !el.matches('.bar-track,.menti-frame') &&
            el.scrollHeight > el.clientHeight + 4 && el.innerText.trim())
          res.err.push(`inhoud afgekapt (${el.scrollHeight - el.clientHeight}px): ${label(el)}`);
      }
      // kapotte afbeeldingen
      for (const img of slide.querySelectorAll('img'))
        if (!img.complete || img.naturalWidth === 0) res.err.push(`afbeelding laadt niet: ${img.getAttribute('src')}`);
      // tekst over decoratie: hit-test van de geverfde vorm (niet de bounding box)
      // onder elke tekstregel die direct op de slide-achtergrond staat
      const opaque = el => {
        for (let a = el; a && a !== slide; a = a.parentElement) {
          const bg = getComputedStyle(a).backgroundColor;
          if (bg && bg !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(bg)) return true;
        }
        return false;
      };
      const st = document.createElement('style');
      st.textContent = '.deco,.deco *{pointer-events:visiblePainted!important}';
      document.head.appendChild(st);
      const texts = content.filter(el => el.matches('h1,h2,h3,p,li,.kicker,.lede,.pull') && !opaque(el));
      for (const el of texts) {
        const range = document.createRange(); range.selectNodeContents(el);
        let hits = 0, total = 0;
        for (const r of range.getClientRects()) {
          for (let k = 1; k <= 12; k++) for (const fy of [0.3, 0.7]) {
            total++;
            const x = r.left + (r.width * k) / 13, y = r.top + r.height * fy;
            if (document.elementsFromPoint(x, y).some(e => e.tagName.toLowerCase() !== 'svg' && e.closest && e.closest('.deco'))) hits++;
          }
        }
        if (total && hits / total > 0.03)
          res.warn.push(`tekst ligt over decoratie (${Math.round((100 * hits) / total)}% van de regels) — verplaats de deco of de tekst: ${label(el)}`);
      }
      st.remove();
      return res;
    });
    const tag = `slide ${n} @${vp.w}x${vp.h}`;
    for (const e of [...new Set(found.err)]) report.errors.push(`${tag}: ${e}`);
    for (const w of [...new Set(found.warn)]) report.warnings.push(`${tag}: ${w}`);
  }

  if (vp.w === 1920 && args.includes('--pdf')) {
    await page.emulateMedia({ media: 'print' });
    const pdf = resolve(join(out, '..', `${name}.pdf`));
    await page.pdf({ path: pdf, width: '1920px', height: '1080px', printBackground: true });
    report.pdf = pdf;
  }
  await page.close();
}
await browser.close();

writeFileSync(join(out, 'report.json'), JSON.stringify(report, null, 2));
for (const w of report.warnings) console.log('WAARSCHUWING  ' + w);
for (const e of report.errors) console.log('FOUT          ' + e);
console.log(`\nscreenshots: ${out} (${report.shots.length})`);
if (report.pdf) console.log(`pdf: ${report.pdf}`);
console.log(report.errors.length ? `✗ ${report.errors.length} fout(en)` : '✓ geen overflow, fonts en afbeeldingen ok');
process.exit(report.errors.length ? 1 : 0);
