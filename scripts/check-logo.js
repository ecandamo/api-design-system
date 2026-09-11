#!/usr/bin/env node
// check-logo.js — verify every API logo in a file (or folder) renders complete.
//
// Why this exists: the API logo is four SVG elements, and the "+" inside the A is
// two STROKED <line> elements. Hand-copying the logo into an HTML artifact tends to
// drop them, or keep them while dropping the group's stroke — either way the plus
// silently disappears and the artifact ships with a wrong logo. This catches both.
//
// Usage:
//   node check-logo.js <file-or-folder> [...more]
//   node check-logo.js .                 # whole tree
//
// Exit 0 = all logos complete. Exit 2 = at least one problem.

const fs = require('fs');
const path = require('path');

const LETTERFORM = 'M120.17,0c-12.66';        // unique to the API letterform path
const PLUS_V = 'x1="43.9"';                    // vertical stroke of the +
const PLUS_H = 'x1="55.15"';                   // horizontal stroke of the +
const EXT = new Set(['.html', '.htm', '.svg']);

function walk(p, out = []) {
  const st = fs.statSync(p);
  if (st.isFile()) { if (EXT.has(path.extname(p).toLowerCase())) out.push(p); return out; }
  for (const e of fs.readdirSync(p)) {
    if (e === 'node_modules' || e === '.git' || e.startsWith('.')) continue;
    try { walk(path.join(p, e), out); } catch (_) {}
  }
  return out;
}

// Does this <svg> block give the two plus lines a visible stroke?
function plusIsVisible(block) {
  const lines = block.match(/<line\b[^>]*>/g) || [];
  if (lines.length < 2) return false;
  const hasV = lines.some(l => l.includes(PLUS_V));
  const hasH = lines.some(l => l.includes(PLUS_H));
  if (!hasV || !hasH) return false;

  // stroke can come from the line itself, an ancestor <g>, or a CSS class in the file
  const lineStroked = lines.every(l => /stroke\s*=\s*"(?!none)/.test(l));
  const gStroked = (block.match(/<g\b[^>]*>/g) || [])
    .some(g => /stroke\s*=\s*"(?!none)/.test(g));
  const classes = lines.flatMap(l => (l.match(/class="([^"]+)"/) || [, ''])[1].split(/\s+/)).filter(Boolean);
  const classStroked = classes.length > 0 && classes.every(c =>
    new RegExp('\\.' + c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{[^}]*stroke\\s*:\\s*(?!none)').test(block)
  );
  return lineStroked || gStroked || classStroked;
}

// Are the filled parts (letterform + I bar) actually painted?
function bodyIsVisible(block) {
  const shapes = (block.match(/<(?:path|rect)\b[^>]*>/g) || []);
  if (!shapes.length) return false;
  const attrFilled = shapes.some(s => /fill\s*=\s*"(?!none)/.test(s));
  const gFilled = (block.match(/<g\b[^>]*>/g) || []).some(g => /fill\s*=\s*"(?!none)/.test(g));
  const classes = shapes.flatMap(s => (s.match(/class="([^"]+)"/) || [, ''])[1].split(/\s+/)).filter(Boolean);
  const classFilled = classes.some(c =>
    new RegExp('\\.' + c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\{[^}]*fill\\s*:\\s*(?!none)').test(block)
  );
  // no explicit fill anywhere = SVG default black = renders, but flag it as unset
  const anyFill = attrFilled || gFilled || classFilled;
  return { visible: true, explicit: anyFill };
}

const targets = process.argv.slice(2);
if (!targets.length) {
  console.error('usage: node check-logo.js <file-or-folder> [...]');
  process.exit(1);
}

let checked = 0, problems = [];
for (const t of targets) {
  for (const f of walk(path.resolve(t))) {
    let txt;
    try { txt = fs.readFileSync(f, 'utf8'); } catch (_) { continue; }
    if (!txt.includes(LETTERFORM)) continue;
    // the file's <style> blocks travel with each svg for class resolution
    const styles = (txt.match(/<style[\s\S]*?<\/style>/g) || []).join('\n');
    const blocks = txt.match(/<svg[\s\S]*?<\/svg>/g) || [];
    blocks.forEach((b, i) => {
      if (!b.includes(LETTERFORM)) return;
      checked++;
      const scope = b + '\n' + styles;
      const plus = plusIsVisible(scope);
      const body = bodyIsVisible(scope);
      if (!plus) problems.push({ f, i: i + 1, why: 'the + inside the A is missing or unstroked' });
      else if (!body.explicit) problems.push({ f, i: i + 1, why: 'no explicit fill — letterform falls back to black' });
    });
  }
}

console.log(`checked ${checked} API logo instance(s)`);
if (!problems.length) { console.log('OK: every logo has a visible "+" and an explicit fill.'); process.exit(0); }
console.log(`\n${problems.length} problem(s):`);
for (const p of problems) console.log(`  ${p.f}  [svg #${p.i}]  ${p.why}`);
console.log('\nFix: inline assets/api-logo-inline.svg verbatim (currentColor; set colour on the parent), or reference a colour asset file.');
process.exit(2);
