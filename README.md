# Accommodations Plus International — Design System

The single source of truth for API's brand: design tokens, logos, fonts, a
component/graphics library, copyable templates, and the tooling that turns them
into portable, brand-checked deliverables. API builds crew-accommodation and
travel-logistics technology for airlines, cargo, rail, and cruise — the visual
system should read like modern SaaS: confident, data-dense, calm, navy-and-green.

> **Confidential / internal.** This repo carries API brand IP, product marks,
> and ~194 airline "tail" logos. Keep it **private** and confirm redistribution
> rights for third-party marks before sharing outside the company.

---

## Repository layout

```
colors_and_type.css     Design tokens — colors, type, spacing, radii, shadows.
                        Import this to get every variable. THE source of truth.
DESIGN.md               Token/application reference (Google DESIGN.md style).
GUIDELINES.md           Full brand narrative: voice, color, type, motif, rules.
conventions.md          Surface- and edge-case rules (imagery, print, i18n).
SKILL.md                Hermes skill manifest (how an agent consumes this system).

assets/
  api-logo-*.svg        API master logos (navy / green / white / inline) + plus mark.
  products/             7 product brands x 3 variants (-color / -white / -navy) = 21.
  tails/                Airline / carrier logos (on-light + on-dark variants).
  fonts/                Self-hosted .woff2 — Mulish, Questrial, JetBrains Mono.

graphics/               39-component reusable library. Each is a self-contained
                        HTML file with its own tokens + a YAML metadata header.
                        Browse graphics/index.html; metadata in graphics/index.json.

templates/              9 copyable starting points (.dc.html Design Components):
                        marketing-site, sales-deck, sales-sheet, case-study,
                        technical-proposal, commercial-proposal, pricing-sheet,
                        fact-sheet, sales-room.

scripts/
  export-template.js    Render a template in headless Chromium and freeze it into
                        a portable, self-contained HTML (+ optional PDF), with QA.
  check-logo.js         Verify every API logo in a file/tree renders complete.
  build-fonts.js        Regenerate the data-URI @font-face block after font changes.
  brand-lib.js          Shared brand constants used by the scripts.

preview/                Rendered previews of the system.
```

---

## What makes this a design system (not a folder of assets)

1. **Tokens, not hardcoded values.** Every color/type/spacing value is a named
   variable in `colors_and_type.css`. Change once → it waterfalls everywhere.
2. **Self-contained components.** Each `graphics/` file carries its own tokens
   and renders standalone, so it can be composed into any template.
3. **Rules with rationale.** `GUIDELINES.md` and `conventions.md` say *when* and
   *why*, not just *what* — e.g. green callouts are reserved for client
   requirements only; the "+" motif is a brand element, never a tiny glyph.
4. **Verifiable.** `check-logo.js` and the export QA gates prove a deliverable is
   on-brand and portable instead of trusting the eye.

---

## Quick reference

- **Colors:** Navy `#273B6E` (primary), Green `#78BC43` (accent), plus an ink-gray
  neutral ramp. Green is used sparingly — active states, positive deltas, CTAs on
  navy. Full ramp and usage in `colors_and_type.css` / `GUIDELINES.md`.
- **Fonts:** **Mulish** (display/UI), **Questrial** (documents/PPT), **JetBrains
  Mono** (data/IDs/money). Self-hosted as embedded woff2 — offline-safe, no CDN.
- **Icons:** Lucide, 2px stroke, round caps. No emoji, no PNG icons.
- **Motif:** the "+" from the API logo — large on hero surfaces, as the clear-zone
  unit, and for co-branding ("API + [Partner]").

---

## Usage

**Style production code / a new artifact.** Import the tokens and build against
the variables:

```html
<link rel="stylesheet" href="colors_and_type.css">
<!-- then use var(--navy), var(--green), the type scale, etc. -->
```

**Start from a template.** Copy the closest `templates/<slug>/` and edit the copy
(never the shared template). Templates load the live system at runtime, so they
are **not** portable on their own — that's deliberate; they stay current.

**Ship a portable file.** Freeze a filled template into one self-contained,
offline-safe HTML (and optionally a PDF) with QA gates:

```bash
node scripts/export-template.js <input.dc.html> <output.html> \
     [--pdf <out.pdf>] [--letter] [--deck] [--pages N]
```

Pass `--pages N` with the intended page/slide count so an overflow can never ship
unnoticed. Decks are 16:9 — always export them with `--deck`.

> **Requirement:** `export-template.js` needs headless Chromium via Playwright.
> It currently references a macOS Homebrew Playwright path
> (`/opt/homebrew/lib/node_modules/playwright`); adjust that `require(...)` for
> your environment, or `npm i -D playwright && npx playwright install chromium`
> and point it at the installed package. `check-logo.js` and `build-fonts.js` are
> pure Node with no browser dependency.

---

## Continuous integration

`.github/workflows/integrity.yml` runs on every push/PR the checks that need no
browser:

- **Logo integrity** across the whole tree (`check-logo.js`).
- **Token-filename consistency** — guards against the classic
  `colors_and_type.css` vs `colors-and-type.css` rename breakage.
- **Counts vs. claims** — 39 graphics, 9 templates, 21 product SVGs, 9 fonts.

Portable-export QA (the Chromium render) is a local/macOS step, not CI.

---

## Conventions & standing rules

The design decisions that keep output consistent (three deal-document types and
what each may contain, pricing-is-always-a-document, callout-color semantics,
asset-usage rules) live in `GUIDELINES.md` and `conventions.md`. Read them before
adding a template or component.
