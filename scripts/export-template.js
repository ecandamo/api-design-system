#!/usr/bin/env node
/**
 * export-template.js — turn a design-system template (or any page that loads this
 * design system at runtime) into a SELF-CONTAINED, portable HTML export, then QA it.
 *
 *   node export-template.js <input.html> <output.html> [--pdf <out.pdf>] [--letter] [--deck] [--pages N]
 *
 * WHY: the templates in templates/<slug>/ deliberately load the LIVE design system
 * at runtime (ds-base.js injects colors_and_type.css; support.js is the DC React
 * runtime; logos are <img src="../../assets/..">). That keeps them current, but the
 * raw .dc.html is NOT portable — email it or open it elsewhere and the styles, fonts
 * and logos break. This produces the frozen, shippable copy: it loads the page in
 * headless Chromium (running the runtime), then serialises the rendered DOM with
 *   - the injected design-system stylesheet inlined into <style>,
 *   - every local <img> asset (logos, product marks) inlined as a data URI,
 *   - the ds-base.js / support.js runtime scripts stripped (already executed),
 *   - self-hosted fonts already embedded (colors_and_type.css carries the woff2
 *     as data-URI @font-face, so no network fetch and offline-safe by default).
 *
 * QA is about PORTABILITY + LOGO INTEGRITY, not token purity: these templates use
 * inline hex by design, so the strict brand-drift hex check (used by the doc skills)
 * does NOT apply here and is deliberately not run. Gates:
 *   - logo integrity  (scripts/check-logo.js on the export)
 *   - unresolved assets (any <img src> that did not inline — e.g. [carrier] slots)
 *   - external refs    (any remaining http(s) asset other than Google Fonts)
 *   - page size + count (with --pdf; --letter asserts a US-Letter MediaBox;
 *                        --deck asserts a 16:9 landscape MediaBox (960x540pt);
 *                        --pages N asserts the PDF is exactly N pages)
 *   - sheet overflow   (every .sheet/.page — or in --deck mode every slide
 *                        section[data-screen-label]/.slide — measured against its
 *                        own box; catches content that spills to an extra page OR is
 *                        silently clipped by a fixed height + overflow:hidden)
 *
 * DECK MODE (--deck): the sales-deck template is a stack of fixed 1280x720 (16:9)
 * <section data-screen-label> slides, NOT US-Letter .page/.sheet flow pages. With
 * --deck the export injects a print stylesheet (@page size 1280px 720px, one slide
 * per page, no gaps/shadow/radius in print) so the PDF is true 16:9 landscape with
 * one slide per page, and the fit/clip gate + per-slide QA PNGs target the slides.
 * Pass --pdf --deck --pages N together (N = intended slide count).
 * Exits non-zero if the logo is broken or a non-placeholder asset failed to inline.
 */
const { chromium } = require('/opt/homebrew/lib/node_modules/playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const BRAND = require(path.join(__dirname, 'brand-lib.js'));

const [input, output, ...rest] = process.argv.slice(2);
if (!input || !output) {
  console.error('usage: node export-template.js <input.html> <output.html> [--pdf <out.pdf>] [--letter] [--deck] [--pages N]');
  process.exit(2);
}
const pdfOut = rest.includes('--pdf') ? rest[rest.indexOf('--pdf') + 1] : null;
const LETTER = rest.includes('--letter');
const DECK = rest.includes('--deck');
const WANT_PAGES = rest.includes('--pages') ? parseInt(rest[rest.indexOf('--pages') + 1], 10) : null;
const inputAbs = path.resolve(input);
const inputDir = path.dirname(inputAbs);

// Deck slides are fixed-size 16:9 sections (the sales-deck template tags each with
// data-screen-label); a plain content deck may use .slide. In --deck mode these are
// the "pages" the fit gate + per-slide QA target instead of .sheet/.page.
const PAGE_SEL = DECK ? 'section[data-screen-label], .slide' : '.sheet, .page';

// A src is a deliberate placeholder slot, not a real asset, if it has bracket tokens.
const isPlaceholder = (s) => /\[[^\]]+\]/.test(s);
const mime = (ext) => ({ '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp' }[ext.toLowerCase()] || 'application/octet-stream');

(async () => {
  const failures = [], notes = [];
  const browser = await chromium.launch();
  // Deck slides are 1280px wide; a 1000px viewport would clip them (and their QA
  // PNGs) horizontally. Letter/A4 pages are ~816px and fit the default fine.
  const vp = DECK ? { width: 1400, height: 820 } : { width: 1000, height: 1300 };
  const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 2 });
  await page.goto('file://' + inputAbs, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  // 1a. collect every local <link rel=stylesheet> (both the template's own and any
  //     ds-base.js injected). NB: fetch() of a file:// sheet from a file:// page is
  //     blocked in headless Chromium, so we read from disk in Node instead — tag the
  //     links, resolve their hrefs here, inline in step 1b. Google-Fonts stays a link.
  const sheetSrcs = await page.evaluate(() => [...document.querySelectorAll('link[rel="stylesheet"]')]
    .map((el, i) => {
      if (/^https?:/.test(el.getAttribute('href') || '')) return null; // leave remote (fonts) alone
      el.setAttribute('data-exp-sheet', i);
      return el.getAttribute('href');
    }));
  const sheetCss = {};
  sheetSrcs.forEach((href, i) => {
    if (!href) return;
    const abs = path.resolve(inputDir, href.replace(/^\.\//, ''));
    if (!fs.existsSync(abs)) { failures.push('stylesheet did not resolve: ' + href); return; }
    sheetCss[i] = fs.readFileSync(abs, 'utf8');
  });
  const rep = await page.evaluate(({ css }) => {
    let inlinedSheets = 0, strippedScripts = 0, dedupedSheets = 0;
    const seen = new Set();
    for (const [i, text] of Object.entries(css)) {
      const link = document.querySelector(`link[data-exp-sheet="${i}"]`);
      if (!link) continue;
      // A template can pull the SAME design-system sheet twice (e.g. the DC
      // helmet runtime + ds-base.js both inject colors_and_type.css). Inlining
      // both would duplicate the whole embedded-font payload (~185 KB each), so
      // inline the first occurrence and just drop later identical ones.
      if (seen.has(text)) { link.remove(); dedupedSheets++; continue; }
      seen.add(text);
      const style = document.createElement('style');
      style.textContent = text;
      link.replaceWith(style);
      inlinedSheets++;
    }
    // any local link that had no disk match: drop the tag so no dead ref ships
    document.querySelectorAll('link[data-exp-sheet]').forEach(el => el.remove());
    for (const s of [...document.querySelectorAll('script[src]')]) { s.remove(); strippedScripts++; }
    // strip HTML comments (authoring hints like "ALSO AVAILABLE in graphics/..") from <body>
    const walk = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_COMMENT);
    const dead = []; let c; while ((c = walk.nextNode())) dead.push(c);
    dead.forEach(n => n.remove());
    return { inlinedSheets, strippedScripts, dedupedSheets };
  }, { css: sheetCss });

  // 1c. DECK mode: inject a print stylesheet so BOTH the portable HTML (Cmd-P) and
  //     the generated PDF render as true 16:9 landscape, one slide per page. The
  //     sales-deck template stacks fixed 1280x720 sections inside a padded, gapped
  //     flex wrapper with a page-chrome background + per-slide radius/shadow — all of
  //     that is screen chrome that must vanish in print or it bleeds onto the page.
  if (DECK) {
    await page.evaluate(() => {
      // Tag every ancestor between each slide and <body> so print can flatten the
      // wrapper chain regardless of how deeply the DC runtime nests it (the sales-deck
      // wrapper is #dc-root > .sc-host > div[flex,gap,padding] — a plain "body > div"
      // rule misses it, and its residual gap/padding pushes each exactly-720px slide
      // past its exactly-720px page, spawning blank pages).
      const slides = document.querySelectorAll('section[data-screen-label], .slide');
      slides.forEach((sl) => {
        let el = sl.parentElement;
        while (el && el !== document.body) { el.setAttribute('data-deck-flatten', '1'); el = el.parentElement; }
      });
      const s = document.createElement('style');
      s.setAttribute('data-deck-print', '1');
      s.textContent = `
@page { size: 1280px 720px; margin: 0; }
@media print {
  html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }
  [data-deck-flatten] { display: block !important; padding: 0 !important; margin: 0 !important;
    gap: 0 !important; background: #fff !important; min-height: 0 !important;
    max-width: none !important; width: auto !important; align-items: initial !important; }
  section[data-screen-label], .slide {
    break-after: page; page-break-after: always;
    break-inside: avoid; page-break-inside: avoid;
    border-radius: 0 !important; box-shadow: none !important; margin: 0 !important; flex: none !important; }
  section[data-screen-label]:last-of-type, .slide:last-of-type {
    break-after: auto; page-break-after: auto; }
}`;
      document.head.appendChild(s);

      // Presenter mode (tier 1): a self-contained inline runtime + screen-only CSS,
      // DORMANT until the viewer presses P. It only reads/toggles a body class and
      // shows one fixed, scaled-to-fit slide at a time — it never mutates the DOM at
      // load, so the at-rest scroll-stack, the fit gate, and the PDF are all untouched
      // (the style is gated on body.deck-presenting; the script creates its counter/hint
      // lazily on real user input, guarded off under automation). Degrades to the plain
      // scroll deck with JS off. Inline (no src) so the export's script-strip keeps it.
      const ps = document.createElement('style');
      ps.setAttribute('data-deck-present', '1');
      ps.textContent = `
body.deck-presenting { overflow: hidden !important; background: #000 !important; cursor: none; }
body.deck-presenting.deck-cursor { cursor: default; }
body.deck-presenting [data-deck-flatten] { background: transparent !important; padding: 0 !important; margin: 0 !important; gap: 0 !important; box-shadow: none !important; }
body.deck-presenting section[data-screen-label], body.deck-presenting .slide {
  position: fixed !important; top: 50% !important; left: 50% !important;
  margin: 0 !important; box-shadow: none !important; border-radius: 0 !important; flex: none !important;
  transform: translate(-50%, -50%) scale(var(--deck-scale, 1)); transform-origin: center center;
  opacity: 0; pointer-events: none; transition: opacity .22s ease; z-index: 1; }
body.deck-presenting section[data-screen-label].deck-current, body.deck-presenting .slide.deck-current {
  opacity: 1; pointer-events: auto; z-index: 2; }
.deck-ui { position: fixed; z-index: 2147483000; font-family: 'Mulish', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.deck-counter { right: 20px; bottom: 16px; font-size: 12px; letter-spacing: .04em; color: rgba(255,255,255,.5); font-variant-numeric: tabular-nums; pointer-events: none; }
.deck-hint { right: 20px; bottom: 16px; display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 9999px;
  background: rgba(11,20,40,.82); color: #fff; font-size: 12.5px; font-weight: 600; cursor: pointer;
  box-shadow: 0 6px 20px rgba(11,20,40,.28); transition: opacity .4s ease; }
.deck-hint .k { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; background: rgba(255,255,255,.16); padding: 2px 6px; border-radius: 5px; }
@media print { .deck-ui { display: none !important; } }`;
      document.head.appendChild(ps);

      const pj = document.createElement('script');
      pj.setAttribute('data-deck-present', '1');
      pj.textContent = `
(function(){
  function init(){
    var slides = Array.prototype.slice.call(document.querySelectorAll('section[data-screen-label], .slide'));
    if(!slides.length) return;
    var idx=0, on=false, hint=null, counter=null, ht=null, ct=null;
    var auto = navigator.webdriver;
    function scale(){ var s=Math.min(window.innerWidth/1280, window.innerHeight/720); document.documentElement.style.setProperty('--deck-scale', s); }
    function show(i){
      idx = Math.max(0, Math.min(slides.length-1, i));
      for(var n=0;n<slides.length;n++){ slides[n].classList.toggle('deck-current', n===idx); }
      if(counter) counter.textContent = (idx+1)+' / '+slides.length;
    }
    function enter(){
      if(on) return; on=true;
      document.body.classList.add('deck-presenting'); scale();
      if(!counter){ counter=document.createElement('div'); counter.className='deck-ui deck-counter'; document.body.appendChild(counter); }
      counter.style.display=''; if(hint) hint.style.display='none';
      var best=0, bd=Infinity;
      for(var n=0;n<slides.length;n++){ var d=Math.abs(slides[n].getBoundingClientRect().top); if(d<bd){ bd=d; best=n; } }
      show(best);
    }
    function exit(){
      if(!on) return; on=false;
      document.body.classList.remove('deck-presenting','deck-cursor');
      if(counter) counter.style.display='none';
      if(document.fullscreenElement) document.exitFullscreen().catch(function(){});
      slides[idx].scrollIntoView({block:'center'});
    }
    function poke(){
      if(on){ document.body.classList.add('deck-cursor'); clearTimeout(ct); ct=setTimeout(function(){ document.body.classList.remove('deck-cursor'); },2000); return; }
      if(auto) return;
      if(!hint){ hint=document.createElement('div'); hint.className='deck-ui deck-hint'; hint.innerHTML='Present <span class="k">P</span>'; hint.addEventListener('click', enter); document.body.appendChild(hint); }
      hint.style.display=''; hint.style.opacity='1';
      clearTimeout(ht); ht=setTimeout(function(){ if(hint) hint.style.opacity='0'; },3500);
    }
    window.addEventListener('resize', function(){ if(on) scale(); });
    window.addEventListener('mousemove', poke, {passive:true});
    document.addEventListener('keydown', function(e){
      var k=e.key;
      if(!on){ if(k==='p'||k==='P'){ e.preventDefault(); enter(); } return; }
      if(k==='Escape'||k==='p'||k==='P'){ e.preventDefault(); exit(); }
      else if(k==='ArrowRight'||k===' '||k==='PageDown'||k==='Enter'){ e.preventDefault(); show(idx+1); }
      else if(k==='ArrowLeft'||k==='PageUp'){ e.preventDefault(); show(idx-1); }
      else if(k==='Home'){ e.preventDefault(); show(0); }
      else if(k==='End'){ e.preventDefault(); show(slides.length-1); }
      else if(k==='f'||k==='F'){ e.preventDefault(); if(!document.fullscreenElement) document.documentElement.requestFullscreen().catch(function(){}); else document.exitFullscreen().catch(function(){}); }
    });
    document.addEventListener('click', function(e){ if(!on) return; if(e.target.closest && e.target.closest('a')) return; show(idx+1); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();`;
      document.head.appendChild(pj);
    });
  }

  // 2. inline local <img> assets as data URIs (done in Node so we can read files).
  const imgs = await page.evaluate(() => [...document.querySelectorAll('img[src]')].map((el, i) => {
    el.setAttribute('data-exp-idx', i); return el.getAttribute('src');
  }));
  const dataUris = {};
  imgs.forEach((src, i) => {
    if (!src || src.startsWith('data:')) return;
    if (/^https?:/.test(src)) { notes.push('external image left as-is: ' + src); return; }
    if (isPlaceholder(src)) { notes.push('placeholder slot (expected, not inlined): ' + src); return; }
    const abs = path.resolve(inputDir, src.replace(/^\.\//, ''));
    if (!fs.existsSync(abs)) { failures.push('asset did not resolve: ' + src); return; }
    const ext = path.extname(abs);
    const b64 = fs.readFileSync(abs).toString('base64');
    dataUris[i] = `data:${mime(ext)};base64,${b64}`;
  });
  await page.evaluate((map) => {
    for (const [i, uri] of Object.entries(map)) {
      const el = document.querySelector(`img[data-exp-idx="${i}"]`);
      if (el) { el.setAttribute('src', uri); el.removeAttribute('data-exp-idx'); }
    }
    document.querySelectorAll('img[data-exp-idx]').forEach(el => el.removeAttribute('data-exp-idx'));
  }, dataUris);

  // 3. serialise the frozen DOM and write the export.
  const html = await page.evaluate(() => '<!DOCTYPE html>\n' + document.documentElement.outerHTML);
  fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
  fs.writeFileSync(path.resolve(output), html);
  console.log(`inlined ${rep.inlinedSheets} stylesheet(s), ${Object.keys(dataUris).length} image(s); stripped ${rep.strippedScripts} runtime script(s)` +
    (rep.dedupedSheets ? `; deduped ${rep.dedupedSheets} duplicate sheet(s)` : ''));

  // 4. optional PDF + page-size + page-count gate.
  if (pdfOut) {
    fs.mkdirSync(path.dirname(path.resolve(pdfOut)), { recursive: true });
    // Deck: explicit 16:9 landscape page (1280x720px = 13.333x7.5in = 960x540pt),
    //   driven by the injected @page size + preferCSSPageSize. Letter/A4: as authored.
    const pdfOpts = { path: path.resolve(pdfOut), printBackground: true, preferCSSPageSize: true };
    if (DECK) { pdfOpts.width = '1280px'; pdfOpts.height = '720px'; pdfOpts.landscape = true; }
    else { pdfOpts.format = 'Letter'; }
    await page.pdf(pdfOpts);
    const buf = fs.readFileSync(path.resolve(pdfOut)).toString('latin1');
    const mb = buf.match(/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)/);
    const nPages = BRAND.pdfPageCount(path.resolve(pdfOut));
    console.log('pages:', nPages);
    if (mb) {
      const w = Math.round(+mb[1]), h = Math.round(+mb[2]);
      console.log(`PDF MediaBox: ${w}x${h}pt (Letter=612x792, A4=595x842, Deck16:9=960x540)`);
      if (LETTER && !(w === 612 && h === 792)) failures.push(`--letter set but MediaBox is ${w}x${h}, not 612x792`);
      // 16:9 landscape: assert both the ratio (~1.777) and landscape orientation, so
      // a portrait or squished export can't ship unnoticed. Allow ±2pt rounding.
      if (DECK) {
        const ratio = w / h;
        if (!(w > h && Math.abs(ratio - 16 / 9) < 0.03)) {
          failures.push(`--deck set but MediaBox is ${w}x${h}pt (ratio ${ratio.toFixed(3)}), not 16:9 landscape (~960x540)`);
        }
      }
    }
    if (WANT_PAGES != null && nPages !== WANT_PAGES) {
      failures.push(`--pages ${WANT_PAGES} expected but the PDF is ${nPages} page(s): content over/underflows a page`);
    }
  }

  // 4b. sheet-overflow gate (always). Each .sheet/.page must fit the Letter live
  //     area. Over the height means it spills to an extra page (min-height model)
  //     or is silently clipped (fixed height + overflow:hidden). We measure whether
  //     any IN-FLOW CONTENT child extends past the box bottom — NOT raw scrollHeight,
  //     which counts intentional decorative bleed (e.g. an absolutely-positioned
  //     giant "+" on the cover) and would false-positive on it.
  const sheetInfo = await page.evaluate((sel) => {
    const els = [...document.querySelectorAll(sel)];
    return els.map((e, i) => {
      const box = e.getBoundingClientRect();
      let worst = 0;
      for (const c of e.querySelectorAll('*')) {
        const cs = getComputedStyle(c);
        // skip decorative / out-of-flow: absolute/fixed positioning, pointer-events:none
        // flourishes, and zero-size nodes. Real content is in normal flow.
        if (cs.position === 'absolute' || cs.position === 'fixed') continue;
        if (cs.pointerEvents === 'none') continue;
        const r = c.getBoundingClientRect();
        if (r.height < 3) continue;
        const past = Math.round(r.bottom - box.bottom);
        if (past > worst) worst = past;
      }
      return { n: i + 1, h: Math.round(box.height), overflow: getComputedStyle(e).overflow, contentPast: worst };
    });
  }, PAGE_SEL);
  if (sheetInfo.length) {
    for (const s of sheetInfo) {
      // content extends past the page bottom by >2px = real overflow/clip risk
      if (s.contentPast > 2) {
        failures.push(`sheet/page ${s.n}: content extends ${s.contentPast}px past the page` +
          (s.overflow === 'hidden' ? ' and is CLIPPED (overflow:hidden)' : ' (spills to an extra page)'));
      }
    }
    console.log('sheets:', sheetInfo.map(s => `#${s.n}=${s.h}px${s.contentPast > 2 ? ' +' + s.contentPast + 'px' : ''}`).join(', '));
  }

  const qa = path.join(path.dirname(path.resolve(output)), 'qa');
  fs.mkdirSync(qa, { recursive: true });
  const qaBase = path.basename(output, path.extname(output));
  // Per-page QA PNGs FIRST (element.screenshot auto-scrolls each page into view;
  // doing this before the tall fullPage grab avoids stale scroll/clip coords).
  // One image per .sheet/.page into qa/pages/, so a reviewer can inspect a single
  // page without decoding one giant full-doc screenshot (a 28-page doc's fullPage
  // PNG is ~60,000px tall and blows past vision-tool pixel budgets).
  const pagesDir = path.join(qa, 'pages');
  fs.mkdirSync(pagesDir, { recursive: true });
  const pageHandles = await page.$$(PAGE_SEL);
  let qaPageCount = 0;
  for (let i = 0; i < pageHandles.length; i++) {
    const nn = String(i + 1).padStart(2, '0');
    try {
      await pageHandles[i].screenshot({ path: path.join(pagesDir, `${qaBase}-p${nn}.png`) });
      qaPageCount++;
    } catch (e) {
      notes.push(`per-page QA screenshot for page ${i + 1} skipped: ${e.message.split('\n')[0]}`);
    }
  }
  await page.screenshot({ path: path.join(qa, qaBase + '.png'), fullPage: true });
  console.log(`qa: full-page ${qaBase}.png + ${qaPageCount} per-page PNG(s) in qa/pages/`);
  await browser.close();

  // 5. logo integrity on the EXPORT (portable copy is what ships).
  try {
    execFileSync('node', [BRAND.CHECK_LOGO, path.resolve(output)], { stdio: 'pipe' });
    console.log('logo integrity: ok');
  } catch (e) {
    console.log('logo integrity: FAILED\n' + (e.stdout || '').toString());
    failures.push('logo integrity check failed');
  }

  // 6. any remaining external (non-Google-Fonts) refs in the serialised file.
  const finalHtml = fs.readFileSync(path.resolve(output), 'utf8');
  for (const m of finalHtml.matchAll(/\b(?:src|href)\s*=\s*["'](https?:[^"']+)/gi)) {
    if (!/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(m[1])) notes.push('external ref remains: ' + m[1]);
  }

  notes.forEach(n => console.log('  note:', n));
  console.log('wrote', path.resolve(output));
  if (failures.length) {
    console.error('\nFAILED export QA:');
    failures.forEach(f => console.error('  - ' + f));
    process.exit(1);
  }
  console.log('export QA passed');
})();
