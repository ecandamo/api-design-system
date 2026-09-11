# Accommodations Plus International — Design System

Live, filesystem-based design system for **Accommodations Plus International** — the global leader in crew accommodation and travel logistics technology. API serves airlines, cargo carriers, rail operators, and cruise lines across hotel sourcing, crew lodging, ground transportation, irregular-operations (IROPS) response, and billing at scale.

API is a **tech-first company supported by top-notch services** (sourcing, planning, operations, billing). The visual system should feel like modern SaaS software — confident, data-dense, calm, and unmistakably navy-and-green.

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
| **Hotel Express** | Corporate and leisure travel | `hotelexpress-{color,white,navy}.svg` |
| **JetRFP** | Hotel sourcing & rate-negotiation tool | `jetrfp-{color,white,navy}.svg` |
| **DPAX** | Disrupted-passenger | `dpax-{color,white,navy}.svg` |
| **MyCrewCare** | Crew-facing mobile app | `mycrewcare-{color,white,navy}.svg` |
| **eInvoicing** | Billing & reconciliation | `einvoicing-{color,white,navy}.svg` |

**Variants:** `-color` (full navy + green, for light surfaces) · `-white` (reversed, for navy/dark) · `-navy` (single-color, for monochrome print or one-color contexts).

**Rules:** use `-color` on white/light, `-white` on navy or dark imagery, `-navy` where only one ink is available. Don't recolor, stretch, or add effects. Give each the same clear-zone treatment as the API mark. Confirm the product descriptions above — they're my best inference from the names; correct any that are off.

---

## Iconography

- **System:** [Lucide](https://lucide.dev).
- **Style:** 2px stroke, round line-caps and joins, no fills, square 24×24 viewBox, rendered at 16–20px in UI.
- **Color:** `currentColor` — icons take color from their parent.
- **No emoji, no unicode icons, no PNG icons.** Ever.
- **The one exception** is the "+" plus sign — it is a brand element, not a generic icon. Use it large (80px+) on hero surfaces, never as a tiny glyph. See `assets/api-plus-mark.svg`.

The full Lucide set is available via CDN (`https://cdn.jsdelivr.net/npm/lucide-static@latest`). For SVG-icon markup, copy Lucide path data directly at a 24×24 viewBox, 2px stroke, round caps, `currentColor`.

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

- **Surfaces to cover.** This system covers API's sales and marketing collateral: **marketing sites, HTML slide decks, and all sales material** (decks, sheets, proposals, pricing, case studies, fact sheets, sales rooms). The same tokens, type, iconography, and "+" motif extend to every surface above. (Interactive product UIs / dashboards are a separate, future concern — not built here for now.)
- **"+" motif.** ✅ Approved as a decorative background element **at scale** — large washes, dot-grids, oversized watermarks — in addition to its original clear-zone role. Keep it tonal/low-contrast behind content; don't let it compete with foreground type.

## Templates

Nine copyable starting points live under `templates/<slug>/`, each a Design Component (`.dc.html`) that loads the system via its sibling `ds-base.js` (→ `colors_and_type.css`). They appear in the template picker for any project the design system is bound to. Every slide/page/section is directly click-editable; copy placeholders are bracketed (`[Client Name]`, `[Date]`, figures).

| Template | Surface | Format |
|---|---|---|
| **Marketing Site** | One-page landing site | Scrolling web page |
| **Sales Deck** | Sales / marketing presentation | 16:9 slides |
| **Sales Sheet** | One-pager / leave-behind | US Letter print |
| **Case Study** | Customer story | 2-page US Letter print |
| **Technical Proposal** | Full deal proposal — technical solution detail, NO pricing | Multi-page US Letter print |
| **Commercial Proposal** | Full deal proposal — carries pricing + savings guarantee + terms/acceptance, light on technical (points to the Technical Proposal) | Multi-page US Letter print |
| **Pricing Sheet** | Light 1–2 page cost leaflet — masthead, savings hero, fee table, terms, contact-CTA footer | US Letter print |
| **Company Fact Sheet** | Corporate overview | US Letter print |
| **Digital Sales Room** | Co-branded buyer portal | Scrolling web page |

**The three deal-document types — don't confuse them:**
- **Technical Proposal** — the solution, in depth. No pricing anywhere.
- **Commercial Proposal** — the deal's money: pricing detail, savings guarantee, assumptions, terms, acceptance signatures. References the Technical Proposal for solution depth; does NOT re-explain the technology. Ends on its terms/acceptance — **no marketing CTA footer**.
- **Pricing Sheet** — a quick leaflet, not a deal document. Keeps its contact-CTA footer.

**Standing rules**
- **Pricing is always a document, never a website.** All three deal documents are US Letter print, by deliberate decision.
- **The Technical Proposal is technical only — no pricing.** Pricing lives in the Commercial Proposal (full deal) or the Pricing Sheet (leaflet); the technical proposal references them where needed.
- **The Commercial Proposal carries pricing but not the technical solution description** — that belongs in the Technical Proposal, which it references. It ends on terms/acceptance; the marketing contact-CTA footer belongs only on the Pricing Sheet.
- **Green `branded-callout` blocks are reserved for client requirements only.** Never use them for our commitments, SLAs, or marketing claims — those use a different visual treatment (navy-tinted cards, KPI rows, etc).
- Templates are **not** self-contained — they render inside the design system (or a project bound to it). For a portable, offline file, ask for a **self-contained export** and any template is bundled into one inlined `.html` (CSS, fonts, logos, runtime).

## Graphics component library

The shared `graphics/` folder at project root is a **39-component reusable library** — every component is a self-contained HTML file with its own brand tokens and a YAML metadata header (source-trigger, evidence required, insertion guidance, fallback). **Every template can compose from it** — the proposal uses it most extensively, but the same patterns apply to case studies, fact sheets, sales decks, marketing pages, sales rooms, and any future template.

Browse the library at `graphics/index.html`; machine-readable metadata in `graphics/index.json`.

Categories: **cover &amp; navigation** (3), **stats** (4), **cards** (8), **process &amp; diagram** (4), **timeline** (2), **table** (1), **callouts** (2), **header &amp; mockup** (3), **charts** (3), **pricing** (4), **social proof** (2), **cta** (1), **deck** (1), **layout** (1). Pick the most specific match per content pattern.

## Charts

Charts here are **static SVG only** — `graphics/chart-bar`, `chart-line`, `chart-donut`, `lookback-bar-chart`, and the doc skills' `scripts/charts.py`. SVG serializes losslessly into exported HTML/PDF, uses the validated print palette + the 45° hatch-for-third-series rule, and carries no render-timing risk. This is the correct and only chart mechanism for `api-branded-document`, `api-one-pager`, `export-template.js` output, and any emailable/portable file.

**Interactive JS charts (Chart.js, canvas) are intentionally out of scope for this design system.** Canvas doesn't serialize into an export (it would ship blank), and this system covers print/marketing collateral, not live product UIs. When a **dashboard skill** is built (shared interactive HTML dashboards — a real, work-aligned need), it will own Chart.js: vendor it there, or vendor it here under `assets/vendor/` and have the dashboard skill inline it — decide at that point. Until then, no chart library is vendored.

## Next steps (optional)
- See `conventions.md` for imagery, print-document chrome, multi-language, and product iconography rules that aren't covered above.