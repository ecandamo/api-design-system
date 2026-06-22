# API Global Solutions — Design System

Live, filesystem-based design system for **API Global Solutions** — the global leader in crew accommodation and travel logistics technology. API serves airlines, cargo carriers, rail operators, and cruise lines across hotel sourcing, crew lodging, ground transportation, irregular-operations (IROPS) response, and billing at scale.

API is a **tech-first company supported by top-notch services** (sourcing, planning, operations, billing). The visual system should feel like modern operations software — confident, data-dense, calm, and unmistakably navy-and-green.

## Sources used

| Source | Access | What I pulled |
|---|---|---|
| `uploads/api-brand-guidelines.pdf` | ✅ read | Brand colors (Navy `#273B6E`, Green `#78BC43`, Gray `#7F7F7F`, Light Gray `#D4D9E1`), brand fonts (**Sailec** marketing, **Century Gothic** docs), logo rules, "Clear Zone" rule built around the "+" in the logo |
| `uploads/api-logo-blue.svg` + `api-logo-white.svg` | ✅ read | Wordmark. The class-less blue version was rewritten with explicit fills; also produced navy/green/white variants |
| `github.com/ecandamo/foundation-webapp` | ✅ read | Next.js + Tailwind + shadcn/ui starter. **This is a generic scaffold — not the real API product.** I lifted its *structure* (OKLCH token file pattern, shadcn button composition, design-tokens.ts reference format) but replaced its navy/teal/amber palette with API's actual brand colors. Imported source lives in `_source/` for reference |

> **Note:** There is no separate API product codebase or Figma — confirmed by the team. This design system is the **canonical source of truth**: brand DNA from the guidelines, structural pattern from `foundation-webapp`, colors/type/components defined here in `colors_and_type.css`. The Ops Hub UI kit demonstrates the system on a real surface; build all future work (web apps, sites, decks, sales material) directly from these tokens.

---

## Repository index

```
.
├── README.md                    ← you are here
├── SKILL.md                     ← portable skill card
├── conventions.md               ← imagery / print / multi-lang / product iconography conventions
├── colors_and_type.css          ← all tokens (colors, type, spacing, radii, shadows, motion)
├── assets/                      ← logos + motifs
│   ├── api-logo-navy.svg
│   ├── api-logo-green.svg
│   ├── api-logo-white.svg
│   ├── api-plus-mark.svg
│   └── products/                ← product & feature logos (color + white + navy)
│       ├── aces-{color,white,navy}.svg          · ACES
│       ├── acesrail-{color,white,navy}.svg      · ACES Rail
│       ├── hotelexpress-{color,white,navy}.svg  · Hotel Express
│       ├── jetrfp-{color,white,navy}.svg        · JetRFP
│       ├── dpax-{color,white,navy}.svg          · DPAX
│       ├── mycrewcare-{color,white,navy}.svg    · MyCrewCare
│       └── einvoicing-{color,white,navy}.svg    · eInvoicing
├── graphics/                    ← 39-component shared library (used by every template)
│   ├── index.html                   · visual catalogue
│   ├── index.json                   · machine-readable metadata
│   └── <component>.html             · each component self-contained
├── preview/                     ← Design System tab cards (one concept per file)
├── templates/                   ← copyable starting points (Design Components, .dc.html)
│   ├── web-app/                 · authenticated dashboard shell (Ops Hub pattern)
│   ├── marketing-site/          · one-page landing site
│   ├── sales-deck/              · 16:9 slide presentation
│   ├── sales-sheet/             · A4 one-pager / leave-behind
│   ├── case-study/              · 2-page customer story
│   ├── proposal/                · multi-page technical proposal (no pricing)
│   ├── pricing/                 · A4 pricing document (never a web page)
│   ├── fact-sheet/              · A4 company fact sheet
│   └── sales-room/              · co-branded digital sales room
├── ui_kits/
│   ├── ops-hub/                 ← Operations dashboard UI kit (Overview, IROPS, Billing)
│   │   ├── index.html
│   │   ├── Core.jsx
│   │   ├── Overview.jsx
│   │   └── Screens.jsx
│   └── mycrewcare/              ← Crew-facing mobile UI kit (4 representative screens)
│       └── index.html
└── _source/                     ← imported foundation-webapp files, for reference only
```

---

## Content fundamentals

**Voice.** Operational, confident, practical. API talks to dispatchers, crew schedulers, ops directors, and finance controllers — not consumers. Copy should sound like it belongs on an operations console.

**Point of view.**
- Prefer the second person ("Confirm the rooming list") over first ("We'll confirm…")
- Use imperative verbs in actions and labels ("Release block", "Accept & notify", "Reconcile")
- Avoid marketing fluff and emoji

**Casing.**
- Sentence case for UI labels, buttons, table headers — e.g. "Crew lodging", not "Crew Lodging"
- ALL CAPS for tiny eyebrow labels only, always with wide tracking (≥ 0.12em)
- Title Case allowed in marketing display headlines only

**Numbers & units.** Always tabular-numerics, always explicit units. Examples: "3,241 rooms", "$138 /room-night", "+5h delay", "22 pax". Never "lots of" or "many".

**Tone examples.**
- ✅ "IROPS triggered — JL 006. 22 crew impacted. Suggested relocation: Pullman HND (14 rooms available)."
- ✅ "Rate addendum drafted. Sofitel CDG contract expires in 4 days."
- ❌ "Uh oh! Something happened with your flight 😬"

**Emoji, unicode icons?** No emoji. No unicode icon hacks. Icons are Lucide SVGs only.

---

## Visual foundations

**Colors.** Navy is the brand's serious, executive voice; green is operational, active, "go". Most surfaces are white or very pale ink; navy shows up on primary buttons, sidebars, nav chrome, and data hero surfaces. Green is used sparingly — active nav markers, primary CTA inside navy surfaces, live-activity pulses, positive deltas.

**Type.** Mulish (display/UI) is the default; Questrial is reserved for documents/PPT; JetBrains Mono for PNRs, IDs, money, and chart ticks. Strong size contrast — KPI numerals at 30–48px, body at 13–15px. (See Approved typography below.)

**Backgrounds.** Flat. `#FFFFFF` on cards, `#F7F8FB` on page chrome, `#0B1428` on sidebars and data heroes. Hero surfaces can use a dot-grid at 22px spacing or a giant light-opacity "+" as decoration. No photographic backgrounds in UI. No gradients except the single navy→deeper-navy used on IROPS hero surfaces.

**Animation.** Subtle. Hovers lift by 1px with a 180ms ease-out. Pulse dot on live status (2s loop). No bounces, no parallax, no page-transition animations.

**Hover.** Buttons darken by ~8–10% and lift 1px. Table rows tint to `#FAFBFD`. Secondary buttons switch border from `#D4D9E1` → `#273B6E`.

**Press.** 120ms, no color change, `translateY(1px)`.

**Borders.** `#EEF0F5` for interior dividers, `#E4E7EE` for control borders, `#D4D9E1` (brand light gray) for structural separators.

**Shadows.** All navy-tinted (`rgb(39 59 110 / α)`). Five-step elevation: `xs` (flat), `sm` (rest), `md` (hover), `lg` (menu), `xl` (modal).

**Transparency & blur.** Used rarely; only on modal scrims (navy at 40% alpha, no blur). Glassmorphism is not part of this brand.

**Image tone.** When photography is used, prefer cool neutral tones, mild contrast, no heavy grading.

**Radii.** `xs 3px` (tags), `sm 6px` (small chips), `md 10px` (inputs, nav items), `lg 14px` (cards, primary buttons), `xl 20px+` (hero surfaces), `pill` (badges and pill buttons).

**Cards.** 1px border `#EEF0F5` + 12–14px radius + tiny navy-tinted shadow on rest, bigger shadow on hover. Never shadow-only — always border + shadow together.

**Layout rules.** Fixed sidebar (232px), fixed topbar (64px). Content centers at 1280px max. 28px gutters between major cards, 16px between KPI tiles.

---

## Product logos

API's product and feature brands each have their own wordmark, carrying the "+" underline motif and built from the API palette (navy + green). Files live in `assets/products/` in three variants each — `-color`, `-white`, `-navy` (see Variants below).

| Product | What it is | Files |
|---|---|---|
| **ACES** | Core crew-accommodation platform | `aces-{color,white,navy}.svg` |
| **ACES Rail** | Rail-operator edition | `acesrail-{color,white,navy}.svg` |
| **Hotel Express** | Hotel sourcing / booking | `hotelexpress-{color,white,navy}.svg` |
| **JetRFP** | RFP & rate-negotiation tool | `jetrfp-{color,white,navy}.svg` |
| **DPAX** | Disrupted-passenger / IROPS handling | `dpax-{color,white,navy}.svg` |
| **MyCrewCare** | Crew-facing care app | `mycrewcare-{color,white,navy}.svg` |
| **eInvoicing** | Billing & reconciliation | `einvoicing-{color,white,navy}.svg` |

**Variants:** `-color` (full navy + green, for light surfaces) · `-white` (reversed, for navy/dark) · `-navy` (single-color, for monochrome print or one-color contexts).

**Rules:** use `-color` on white/light, `-white` on navy or dark imagery, `-navy` where only one ink is available. Don't recolor, stretch, or add effects. Give each the same clear-zone treatment as the API mark. Confirm the product descriptions above — they're my best inference from the names; correct any that are off.

---

## Iconography

- **System:** [Lucide](https://lucide.dev) (packaged as `lucide-react ^0.577` in the foundation repo).
- **Style:** 2px stroke, round line-caps and joins, no fills, square 24×24 viewBox, rendered at 16–20px in UI.
- **Color:** `currentColor` — icons take color from their parent.
- **No emoji, no unicode icons, no PNG icons.** Ever.
- **The one exception** is the "+" plus sign — it is a brand element, not a generic icon. Use it large (80px+) on hero surfaces, never as a tiny glyph. See `assets/api-plus-mark.svg`.

The full Lucide set is available via CDN (`https://cdn.jsdelivr.net/npm/lucide-static@latest`). A hand-selected working subset is inlined in `ui_kits/ops-hub/Core.jsx` (<Ico name="…" />).

---

## Approved typography

The brand fonts **Sailec** and **Century Gothic** are commercial licenses. After review, the following Google Fonts alternates are **approved as the official typefaces** for this design system — they are the live fonts in `colors_and_type.css` and should be used as-is, not as temporary stand-ins.

| Role | Family | Source |
|---|---|---|
| Display / UI (replaces Sailec) | **Mulish** | Google Fonts |
| Documents / PPT (replaces Century Gothic) | **Questrial** | Google Fonts |
| Data / code / PNRs / money | **JetBrains Mono** | Google Fonts |

All three are free, open-licensed (OFL), and available via the same `@import` already wired into `colors_and_type.css` — no further action needed.

---

## Scope & decisions (resolved)

- **Source of truth.** There is no separate product codebase or Figma to mirror. This design system — `colors_and_type.css` plus the `foundation-webapp` structural pattern — *is* the canonical reference. Build new work directly from it.
- **Surfaces to cover.** This system applies broadly: **web apps, websites, marketing sites, HTML slide decks, and all sales material.** The Ops Hub UI kit is the first build; the same tokens, type, iconography, and "+" motif extend to every surface above. (Decks, marketing pages, and one-pagers are natural next additions.)
- **"+" motif.** ✅ Approved as a decorative background element **at scale** — large washes, dot-grids, oversized watermarks (see the IROPS hero in the Ops Hub kit) — in addition to its original clear-zone role. Keep it tonal/low-contrast behind content; don't let it compete with foreground type.

## Templates

Nine copyable starting points live under `templates/<slug>/`, each a Design Component (`.dc.html`) that loads the system via its sibling `ds-base.js` (→ `colors_and_type.css` + `_ds_bundle.js`). They appear in the template picker for any project the design system is bound to. Every slide/page/section is directly click-editable; copy placeholders are bracketed (`[Client Name]`, `[Date]`, figures).

| Template | Surface | Format |
|---|---|---|
| **Web App** | Authenticated dashboard shell (Ops Hub pattern) | Full-viewport app |
| **Marketing Site** | One-page landing site | Scrolling web page |
| **Sales Deck** | Sales / marketing presentation | 16:9 slides |
| **Sales Sheet** | One-pager / leave-behind | A4 print |
| **Case Study** | Customer story | 2-page A4 print |
| **Technical Proposal** | Deal proposal w/ signature (technical only — no pricing) | Multi-page A4 print |
| **Pricing & Packages** | Plan tiers + comparison | A4 print **document** |
| **Company Fact Sheet** | Corporate overview | A4 print |
| **Digital Sales Room** | Co-branded buyer portal | Scrolling web page |

**Standing rules**
- **Pricing is always a document, never a website.** The Pricing template is A4 print, by deliberate decision.
- **The Proposal template is technical only — no pricing.** Pricing lives in its own document; the proposal references it where needed.
- **Green `branded-callout` blocks are reserved for client requirements only.** Never use them for our commitments, SLAs, or marketing claims — those use a different visual treatment (navy-tinted cards, KPI rows, etc).
- Templates are **not** self-contained — they render inside the design system (or a project bound to it). For a portable, offline file, ask for a **self-contained export** and any template is bundled into one inlined `.html` (CSS, fonts, logos, runtime).
- The **Ops Hub** UI kit in `ui_kits/` stays as the richer multi-screen React reference (Overview / IROPS / Billing); the Web App template is its single-screen, directly-editable counterpart.

## Graphics component library

The shared `graphics/` folder at project root is a **39-component reusable library** — every component is a self-contained HTML file with its own brand tokens and a YAML metadata header (source-trigger, evidence required, insertion guidance, fallback). **Every template can compose from it** — the proposal uses it most extensively, but the same patterns apply to case studies, fact sheets, sales decks, marketing pages, sales rooms, and any future template.

Browse the library at `graphics/index.html`; machine-readable metadata in `graphics/index.json`.

Categories: **cover &amp; navigation** (3), **stats** (4), **cards** (8), **process &amp; diagram** (4), **timeline** (2), **table** (1), **callouts** (2), **header &amp; mockup** (3), **charts** (3), **pricing** (4), **social proof** (2), **cta** (1), **deck** (1), **layout** (1). Pick the most specific match per content pattern.

## Next steps (optional)

- **Branded email templates** — the remaining cross-template gap not yet built (sales follow-up, demo invite, onboarding kickoff, IROPS alert, monthly business review).
- **Web-app patterns beyond the dashboard** — forms, auth screens, empty/error states, modal dialogs (when needed for an actual product surface).
- Add the Sailec / Century Gothic `.woff2` files only if you ever want to move off the approved Google-Fonts stack — not required.
- See `conventions.md` for imagery, print-document chrome, multi-language, and product iconography rules that aren't covered above.