#!/usr/bin/env node
// Visuele QA voor een cedapress-HTML-deck (overgenomen uit clanna): screenshot per slide op 1920×1080 én 1366×768,
// plus automatische detectie van overflow, ontbrekende fonts/afbeeldingen en
// tekst die over decoratie valt. Optioneel PDF-export.
//
// Gebruik:
//   node <cedapress>/renderers/html/qa.mjs presentaties/YYMMDD_onderwerp/YYMMDD_onderwerp.html [--pdf] [--motion] [--out dir]
// Standaard naar <deckmap>/exports/qa (en <deckmap>/exports/<naam>.pdf).
//   --motion  laadt het deck met ?motion (animatie aan ondanks webdriver) en bewaart per slide frames op 150, 400, 800 en
//             1500 ms na binnenkomst in <out>/motion/ (de timeline wordt gepauzeerd en op de tijd gezet: reproduceerbaar).
// Fancy C: daarnaast eindbeeld-check (na 2,5 s en met ?eind gelijk aan de STIL-weergave), animatiebudget (geen tween
// actief na 2,5 s, geen oneindige tween), reduced-motion-run (GSAP zet niets), tooltips (binnen beeld) en notitieveld
// (typen, herladen, pijl rechts blijft op de slide).
// Exit 1 als er fouten zijn.
import { requireDep } from '../lib/deps.mjs';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, basename, join, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const file = args.find(a => !a.startsWith('--'));
if (!file) { console.error('Gebruik: node qa.mjs <deck.html> [--pdf] [--motion] [--out dir]'); process.exit(2); }
const name = basename(file, '.html');
const outIdx = args.indexOf('--out');
const out = resolve(outIdx > -1 ? args[outIdx + 1] : join(dirname(resolve(file)), 'exports', 'qa'));
mkdirSync(out, { recursive: true });

// playwright uit de huidige map of uit cedapress/renderers/node_modules
let chromium;
try { ({ chromium } = requireDep('playwright-chromium')); }
catch (e) { console.error(e.message); process.exit(2); }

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

    // tooltips (.tip): hover en focus, de pop moet in beeld staan; Escape sluit
    const tips = await page.locator('.slide.active .tip').count();
    for (let k = 0; k < tips; k++) {
      const tip = page.locator('.slide.active .tip').nth(k);
      for (const how of ['hover', 'focus']) {
        if (how === 'hover') await tip.hover(); else { await page.mouse.move(2, 2); await tip.focus(); }
        await page.waitForTimeout(400);
        const r = await page.evaluate((k) => {
          const pop = document.querySelectorAll('.slide.active .tip')[k].querySelector('.tip-pop');
          const b = pop.getBoundingClientRect(), cs = getComputedStyle(pop);
          return { l: b.left, t: b.top, r: b.right, b: b.bottom, op: +cs.opacity, vis: cs.visibility, W: innerWidth, H: innerHeight };
        }, k);
        const dir = join(out, 'tip'); mkdirSync(dir, { recursive: true });
        await page.screenshot({ path: join(dir, `${String(n).padStart(2, '0')}_${k + 1}_${how}_${vp.w}x${vp.h}.png`) });
        if (r.op < 0.99 || r.vis !== 'visible') report.errors.push(`${tag}: tooltip ${k + 1} wordt niet zichtbaar bij ${how}`);
        else if (r.l < 0 || r.t < 0 || r.r > r.W || r.b > r.H) report.errors.push(`${tag}: tooltip ${k + 1} valt buiten beeld bij ${how} (${Math.round(r.l)},${Math.round(r.t)} – ${Math.round(r.r)},${Math.round(r.b)} in ${r.W}x${r.H})`);
        if (how === 'focus') {
          await page.keyboard.press('Escape'); await page.waitForTimeout(350);
          const dicht = await page.evaluate((k) => getComputedStyle(document.querySelectorAll('.slide.active .tip')[k].querySelector('.tip-pop')).opacity, k);
          if (+dicht > 0.01) report.errors.push(`${tag}: tooltip ${k + 1} sluit niet met Escape`);
          await page.evaluate(() => document.activeElement && document.activeElement.blur());
        }
      }
      await page.mouse.move(2, 2);
    }
  }

  if (vp.w === 1920 && args.includes('--pdf')) {
    await page.emulateMedia({ media: 'print' });
    const pdf = resolve(join(out, '..', `${name}.pdf`));
    await page.pdf({ path: pdf, width: '1920px', height: '1080px', printBackground: true });
    report.pdf = pdf;
  }
  await page.close();
}

// ---- beweging en interactie ----
const fancy = readFileSync(resolve(file), 'utf8').match(/<meta name="cedapress-fancy" content="([ABC])"/)?.[1];
const VP = { width: 1920, height: 1080 };
const press = (page, k) => page.keyboard.press(k);
const nSlides = async (page) => page.evaluate(() => document.querySelectorAll('.slide').length);
// vingerafdruk van de actieve slide: per element de dekking, transform en inline transform, plus de zichtbare tekst
const vingerafdruk = (page) => page.evaluate(() => {
  const s = document.querySelector('.slide.active');
  const els = [...s.querySelectorAll('*')];
  return {
    tekst: s.innerText.replace(/\s+/g, ' ').trim(),
    el: els.map((e) => {
      const cs = getComputedStyle(e);
      return { id: e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : ''),
        op: +cs.opacity, tr: cs.transform, inl: (e.style && e.style.transform) || '', attr: e.getAttribute('transform') || '' };
    }),
  };
});
const doorloop = async (page, wacht) => { // alle slides langs, vingerafdruk per slide
  const n = await nSlides(page), res = [];
  await page.keyboard.press('Home'); 
  for (let k = 1; k <= n; k++) { if (k > 1) await press(page, 'ArrowRight'); await page.waitForTimeout(wacht); res.push(await vingerafdruk(page)); }
  return res;
};

if (args.includes('--motion')) {
  const dir = join(out, 'motion'); mkdirSync(dir, { recursive: true });
  const page = await browser.newPage({ viewport: VP });
  await page.goto(url + '?motion'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400);
  const n = await nSlides(page);
  await press(page, 'Home');
  for (let k = 1; k <= n; k++) {
    if (k > 1) { await press(page, 'ArrowRight'); }
    await page.evaluate(() => { if (window.__cpTl) window.__cpTl.pause(); });
    await page.waitForTimeout(450); // de slide-overgang (CSS) loopt los van de timeline
    for (const ms of [150, 400, 800, 1500]) {
      const heeft = await page.evaluate((ms) => { const tl = window.__cpTl; if (!tl) return false; tl.time((ms / 1000) * tl.timeScale()); return true; }, ms);
      await page.waitForTimeout(60);
      const f = join(dir, `${String(k).padStart(2, '0')}_${ms}ms.png`);
      await page.screenshot({ path: f }); report.shots.push(f);
      if (!heeft && ms === 150) report.warnings.push(`slide ${k}: geen timeline (geen bewegend component) — motion-frames zijn gelijk`);
    }
  }
  await page.close();
}

if (fancy === 'C') {
  const static_ = async () => { const p = await browser.newPage({ viewport: VP }); await p.goto(url); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); const r = await doorloop(p, 900); await p.close(); return r; };
  const basis = await static_();
  const vergelijk = (naam, res) => res.forEach((r, k) => {
    const b = basis[k], fouten = [];
    if (r.tekst !== b.tekst) fouten.push(`tekst wijkt af van de STIL-weergave ("${r.tekst.slice(0, 60)}" tegen "${b.tekst.slice(0, 60)}")`);
    if (r.el.length === b.el.length) r.el.forEach((e, j) => {
      const o = b.el[j];
      if (Math.abs(e.op - o.op) > 0.01) fouten.push(`dekking ${e.op} i.p.v. ${o.op}: <${e.id}>`);
      if (e.tr !== o.tr) fouten.push(`transform ${e.tr} i.p.v. ${o.tr}: <${e.id}>`);
      if (e.inl) fouten.push(`inline transform blijft staan (${e.inl}): <${e.id}>`);
      if (e.attr !== o.attr) fouten.push(`transform-attribuut ${e.attr || '(leeg)'} i.p.v. ${o.attr || '(leeg)'}: <${e.id}>`);
    }); else fouten.push(`aantal elementen wijkt af (${r.el.length} tegen ${b.el.length})`);
    for (const f of [...new Set(fouten)].slice(0, 5)) report.errors.push(`slide ${k + 1} (${naam}): eindbeeld niet gelijk aan STIL — ${f}`);
  });

  // 2,5 s na binnenkomst: eindbeeld, geen actieve tween, geen oneindige tween
  {
    const page = await browser.newPage({ viewport: VP });
    await page.goto(url + '?motion'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
    const rijk = await page.evaluate(() => document.body.classList.contains('rijk'));
    if (!rijk) report.errors.push('fancy C, maar body heeft geen klasse rijk met ?motion — bewegingslaag draait niet (GSAP geladen?)');
    const n = await nSlides(page), res = []; await press(page, 'Home');
    for (let k = 1; k <= n; k++) {
      if (k > 1) await press(page, 'ArrowRight');
      await page.waitForTimeout(2600);
      res.push(await vingerafdruk(page));
      const t = await page.evaluate(() => {
        const kids = window.gsap ? gsap.globalTimeline.getChildren(true, true, true) : [];
        return { actief: kids.filter((x) => x.isActive()).length, oneindig: kids.filter((x) => x.repeat() === -1 || x.totalDuration() === Infinity).length };
      });
      if (t.actief) report.errors.push(`slide ${k}: ${t.actief} tween(s) nog actief 2,5 s na binnenkomst — animatiebudget is 1,8 s`);
      if (t.oneindig) report.errors.push(`slide ${k}: ${t.oneindig} oneindige tween(s) (repeat -1) — niet toegestaan`);
    }
    vergelijk('2,5 s', res);
    await page.close();
  }
  // ?eind: alles gebouwd en direct naar het eindbeeld
  {
    const page = await browser.newPage({ viewport: VP });
    await page.goto(url + '?eind'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(300);
    vergelijk('?eind', await doorloop(page, 700));
    await page.close();
  }
  // reduced motion: GSAP zet niets, ook niet met ?motion (STIL wint)
  {
    const ctx = await browser.newContext({ viewport: VP, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(url + '?motion'); await page.waitForTimeout(300);
    const n = await nSlides(page); await press(page, 'Home');
    for (let k = 1; k <= n; k++) { if (k > 1) await press(page, 'ArrowRight'); await page.waitForTimeout(300); }
    const r = await page.evaluate(() => ({
      rijk: document.body.classList.contains('rijk'),
      tweens: window.gsap ? gsap.globalTimeline.getChildren(true, true, true).length : 0,
      inline: [...document.querySelectorAll('.slide [style]')].filter((e) => /(^|;)\s*(transform|opacity|scale|translate|rotate|stroke-dash)/.test(e.getAttribute('style'))).length,
    }));
    const src = readFileSync(resolve(file), 'utf8').match(/<section\b[\s\S]*<\/section>/)?.[0] || '';
    const statisch = [...src.matchAll(/\sstyle="([^"]*)"/g)].filter((m) => /(^|;)\s*(transform|opacity|scale|translate|rotate|stroke-dash)/.test(m[1])).length;
    if (r.rijk) report.errors.push('reduced motion: body heeft klasse rijk');
    if (r.tweens) report.errors.push(`reduced motion: GSAP heeft ${r.tweens} tween(s) gemaakt`);
    if (r.inline !== statisch) report.errors.push(`reduced motion: ${r.inline} inline stijlen met transform/opacity, het bronbestand heeft er ${statisch} — GSAP heeft iets gezet`);
    await ctx.close();
  }
}

// notitieveld: typen, herladen, bewaard; pijl rechts in het veld verspringt de slide niet
{
  const page = await browser.newPage({ viewport: VP });
  await page.goto(url); await page.waitForTimeout(300);
  const nr = await page.evaluate(() => [...document.querySelectorAll('.slide')].findIndex((s) => s.querySelector('.nv-tekst')) + 1);
  if (nr > 0) {
    await page.goto(url + '#s' + nr); await page.waitForTimeout(600);
    const veld = page.locator('.slide.active .nv-tekst').first();
    await veld.click(); await page.keyboard.type('qa-notitie 123');
    await page.keyboard.press('ArrowRight'); await page.keyboard.press(' ');
    const nog = await page.evaluate(() => [...document.querySelectorAll('.slide')].findIndex((s) => s.classList.contains('active')) + 1);
    if (nog !== nr) report.errors.push(`notitieveld: pijl rechts of spatie in het veld verspringt de slide (van ${nr} naar ${nog})`);
    await page.waitForTimeout(200);
    await page.reload(); await page.waitForTimeout(600);
    const tekst = await page.evaluate(() => document.querySelector('.slide.active .nv-tekst').innerText);
    if (!tekst.includes('qa-notitie 123')) report.errors.push(`notitieveld: tekst niet bewaard na herladen (kreeg "${tekst}")`);
    const dir = join(out, 'notities'); mkdirSync(dir, { recursive: true });
    await page.screenshot({ path: join(dir, `${String(nr).padStart(2, '0')}_notitieveld.png`) });
    await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('cedapress-notes-')).forEach((k) => localStorage.removeItem(k)));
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
