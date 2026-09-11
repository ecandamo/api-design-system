// brand-lib.js — the single point where API document skills pull brand truth.
//
// Every downstream document skill (api-branded-document, api-one-pager) reads
// tokens, the logo and the brand-QA checks FROM HERE, which in turn reads them
// from the live design system in this same skill. Update colors_and_type.css or
// api-logo-inline.svg and the change waterfalls to the next build of every
// document — nobody hardcodes a hex downstream.
//
// Exports:
//   brandTokens()        -> string: the @import font line(s) + the :root{...}
//                           block lifted verbatim from colors_and_type.css.
//                           Inline this into a document's <head> so the artifact
//                           is self-contained AND its palette is the live one.
//   inlineLogo()         -> string: the currentColor <svg> logo, ready to drop
//                           into the DOM (set colour on the parent element).
//   pdfPageCount(pdf)    -> number: exact page count of a Chromium-produced PDF,
//                           pure Node, no Python / PyPDF2.
//   auditBrand(htmlPath) -> {problems:[], notes:[]}: the brand-QA checks that
//                           used to live in the external brand-qa agent — raw hex
//                           outside :root, non-brand fonts, emoji, external asset
//                           refs. Logo integrity is a separate spawn of
//                           check-logo.js (see render scripts).
//   DESIGN_SYSTEM        -> absolute path to this design-system skill root.

const fs = require('fs');
const path = require('path');

const DESIGN_SYSTEM = path.resolve(__dirname, '..');
const TOKENS_CSS = path.join(DESIGN_SYSTEM, 'colors_and_type.css');
const LOGO_INLINE = path.join(DESIGN_SYSTEM, 'assets', 'api-logo-inline.svg');
const CHECK_LOGO = path.join(__dirname, 'check-logo.js');

// Fonts the design system actually approves, plus CSS generic families and the
// system-fallback identifiers that legitimately appear in a font stack.
const ALLOWED_FONTS = new Set([
  'mulish', 'questrial', 'jetbrains mono',
  'ui-sans-serif', 'system-ui', '-apple-system', 'blinkmacsystemfont',
  'segoe ui', 'sans-serif', 'ui-monospace', 'sf mono', 'menlo', 'monospace',
  'ui-serif', 'serif', 'roboto', 'helvetica neue', 'arial',
]);

function brandTokens() {
  const css = fs.readFileSync(TOKENS_CSS, 'utf8');
  // Self-hosted fonts: the generated @font-face block (data-URI woff2, no network)
  // lives between __FONTS_START__/__FONTS_END__ markers. Carry it verbatim so the
  // doc-skill exports embed the fonts too. Fall back to any legacy @import line if
  // the block is absent (older colors_and_type.css) so this never emits nothing.
  const faceBlock = (css.match(/\/\*__FONTS_START__[\s\S]*?__FONTS_END__\*\//) || [])[0];
  const imports = faceBlock
    ? faceBlock
    : (css.match(/@import\s+url\([^)]*\)[^;]*;/g) || []).join('\n');
  const root = (css.match(/:root\s*\{[\s\S]*?\n\}/) || [])[0];
  if (!root) throw new Error('brand-lib: no :root{} block found in ' + TOKENS_CSS);
  return (imports ? imports + '\n' : '') + root + '\n';
}

function inlineLogo() {
  const svg = fs.readFileSync(LOGO_INLINE, 'utf8').match(/<svg[\s\S]*<\/svg>/);
  if (!svg) throw new Error('brand-lib: no <svg> found in ' + LOGO_INLINE);
  return svg[0];
}

// Chromium emits uncompressed PDFs, so leaf page objects are greppable.
function pdfPageCount(pdfPath) {
  const s = fs.readFileSync(pdfPath).toString('latin1');
  const leaves = (s.match(/\/Type\s*\/Page[^s]/g) || []).length;
  if (leaves) return leaves;
  const counts = [...s.matchAll(/\/Count\s+(\d+)/g)].map(m => +m[1]);
  return counts.length ? Math.max(...counts) : 0;
}

// Strip regions where a raw hex or font name is legitimate, so what remains is
// the author's own markup/CSS — which must go through var(--token), never a hex.
function stripLegit(html) {
  return html
    .replace(/:root\s*\{[\s\S]*?\n\}/g, '')      // the inlined brand token block
    .replace(/<svg[\s\S]*?<\/svg>/g, '')          // logos / figures carry their own colours
    .replace(/@import[^;]+;/g, '');               // the google-fonts import line
}

function auditBrand(htmlPath) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const scrubbed = stripLegit(html);
  const problems = [], notes = [];

  // 1. Raw hex outside :root / svg — the drift signal.
  const hexes = [...new Set((scrubbed.match(/#[0-9a-fA-F]{3,8}\b/g) || []))];
  if (hexes.length) problems.push('raw hex outside :root (use a var(--token)): ' + hexes.join(', '));

  // 2. Non-brand fonts named in a font-family declaration.
  const badFonts = new Set();
  for (const m of scrubbed.matchAll(/font-family\s*:\s*([^;}\n]+)/gi)) {
    for (let name of m[1].split(',')) {
      name = name.trim().replace(/['"]/g, '').toLowerCase();
      if (name && !name.startsWith('var(') && !ALLOWED_FONTS.has(name)) badFonts.add(name);
    }
  }
  if (badFonts.size) problems.push('non-brand font(s): ' + [...badFonts].join(', '));

  // 3. Emoji — never in API collateral.
  const emoji = html.match(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}\uFE0F]/gu);
  if (emoji) problems.push('emoji present (' + [...new Set(emoji)].slice(0, 8).join(' ') + ')');

  // 4. External asset references (google-fonts @import already stripped as legit).
  const ext = [];
  for (const m of html.matchAll(/\b(?:src|href)\s*=\s*["'](https?:[^"']+)/gi)) {
    if (!/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(m[1])) ext.push(m[1]);
  }
  for (const m of scrubbed.matchAll(/url\(\s*["']?(https?:[^)"']+)/gi)) {
    if (!/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(m[1])) ext.push(m[1]);
  }
  if (ext.length) notes.push('external asset reference(s) — embed for a portable artifact: ' + [...new Set(ext)].slice(0, 6).join(', '));

  return { problems, notes };
}

module.exports = { DESIGN_SYSTEM, CHECK_LOGO, brandTokens, inlineLogo, pdfPageCount, auditBrand };
