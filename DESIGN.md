# DESIGN.md — Accommodations Plus International

Design reference for the Accommodations Plus International design system. Tokens are defined in `colors_and_type.css`; this file summarizes how to apply them. For fuller narrative see `GUIDELINES.md`; for surface-specific rules see `conventions.md`.

**Feel:** modern SaaS software — confident, data-dense, calm, unmistakably navy-and-green. Geometry-first, photography-second: the "+" motif, the palette, dot-grids, and oversized type do the work imagery usually would.

---

## Color

**Brand palette**

| Token | Hex | Role |
|---|---|---|
| `--api-navy` | `#273B6E` | Primary — serious, executive voice |
| `--api-green` | `#78BC43` | Secondary — operational, active, "go" |
| `--api-gray` | `#7F7F7F` | Neutral |
| `--api-light-gray` | `#D4D9E1` | Surface tint / structural separators |
| `--api-black` | `#0B1020` | Tuned navy-black |

Full 50–900 ramps exist for navy (`--navy-*`), green (`--green-*`), and a cool navy-tinted neutral (`--ink-*`).

**Usage.** Most surfaces are white or very pale ink. Navy carries primary buttons, sidebars, nav chrome, and data-hero surfaces. Green is used **sparingly** — active nav markers, primary CTA inside navy surfaces, live-activity pulses, positive deltas.

**Semantic tokens.** Build from these, not raw hexes: `--bg`, `--surface`, `--fg` / `--fg-muted` / `--fg-subtle`, `--primary` (+ `-hover`/`-active`/`-fg`), `--accent` (+ variants), `--border` / `--border-strong`, `--ring`, and status pairs (`--success`/`--success-bg`, `--warning`, `--danger`, `--info`).

**Backgrounds.** Flat. `#FFFFFF` cards · `#F7F8FB` page chrome · `#0B1428` sidebars & data heroes. No photographic UI backgrounds. No gradients except the single navy→deeper-navy on IROPS hero surfaces.

---

## Type

| Role | Family | Token |
|---|---|---|
| Display / UI | **Mulish** | `--font-display`, `--font-sans` |
| Documents / PPT | **Questrial** | `--font-docs` |
| Data / code / PNRs / money | **JetBrains Mono** | `--font-mono` |

All three are approved OFL Google Fonts, already `@import`ed in `colors_and_type.css`.

**Scale.** `--fs-xs 12` → `--fs-6xl 76`, built on a 1.2 minor-third at 16px base. Strong size contrast: KPI numerals 30–48px, body 13–16px. Line-heights `--lh-tight 1.1` → `--lh-relaxed 1.65`; tracking `--tracking-tight -0.02em` → `--tracking-widest 0.12em`.

**Casing.** Sentence case for UI labels/buttons/headers. ALL CAPS only on tiny eyebrows, always tracking ≥ 0.12em. Title Case only in marketing display headlines. Numbers are always tabular, always with explicit units ("3,241 rooms", "$138 /room-night").

---

## Space, shape, elevation

- **Spacing** — 4px base: `--space-1 4` … `--space-24 96`. Major card gutters 28px, KPI-tile gaps 16px.
- **Radii** — `xs 3` tags · `sm 6` chips · `md 10` inputs/nav · `lg 14` cards & primary buttons · `xl 20+` hero surfaces · `pill` badges.
- **Shadows** — all navy-tinted (`rgb(39 59 110 / α)`). Five steps: `xs` flat · `sm` rest · `md` hover · `lg` menu · `xl` modal.
- **Borders** — `#EEF0F5` interior dividers · `#E4E7EE` control borders · `#D4D9E1` structural separators.
- **Cards** — always border + shadow together (never shadow alone): 1px `#EEF0F5`, 12–14px radius, small navy-tinted shadow at rest, larger on hover.
- **Layout** — fixed 232px sidebar, fixed 64px topbar, content max 1280px.

---

## Motion & interaction

Subtle only. Tokens: `--dur-fast 120ms`, `--dur-base 180ms`, `--dur-slow 280ms`; `--ease-out`, `--ease-in-out`.

- **Hover** — buttons darken ~8–10% and lift 1px (180ms ease-out); table rows tint `#FAFBFD`; secondary buttons border `#D4D9E1` → `#273B6E`.
- **Press** — 120ms, `translateY(1px)`, no color change.
- **Live status** — 2s pulse loop. No bounces, no parallax, no page-transition animation.
- **Transparency** — rare; modal scrims are navy at 40% alpha, no blur. No glassmorphism.

---

## Iconography & the "+" motif

- **Icons:** Lucide only — 2px stroke, round caps/joins, no fills, 24×24 viewBox, rendered 16–20px, `currentColor`. No emoji, no unicode icon hacks, no PNG icons.
- **The "+":** a brand element, not an icon. Use large (80px+) on hero surfaces as tonal, low-contrast decoration (washes, dot-grids at 22px, oversized watermarks) — never as a tiny glyph. Asset: `assets/api-plus-mark.svg`.

---

## Voice

Operational, confident, practical — talking to dispatchers, schedulers, ops directors, finance controllers, not consumers. Second person and imperative verbs ("Release block", "Reconcile"). No marketing fluff, no emoji.

- ✅ "IROPS triggered — JL 006. 22 crew impacted. Suggested relocation: Pullman HND (14 rooms available)."
- ❌ "Uh oh! Something happened with your flight 😬"

---

## Building on the system

- **Tokens** — `colors_and_type.css` is the single source of truth. Build from semantic tokens; use `oklch` only to derive harmonious in-between values, never invent fresh hexes.
- **Logos** — API mark in `assets/` (navy/green/white); 7 product wordmarks in `assets/products/` as `-color` / `-white` / `-navy`.
- **Graphics** — 39-component reusable library in `graphics/` (browse `graphics/index.html`); compose from it rather than hand-building diagrams, stats, callouts, charts.
- **Templates** — eight copyable starting points under `templates/<slug>/` (marketing site, sales deck, sales sheet, case study, proposal, pricing, fact sheet, sales room). Pricing is always a US Letter document; the proposal is technical only, no pricing.
- **Conventions** — imagery, US Letter print chrome, multi-language, and product-icon rules live in `conventions.md`.
