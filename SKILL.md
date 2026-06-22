---
name: api-global-solutions-design
description: Use this skill to generate well-branded interfaces and assets for API Global Solutions (crew accommodation and travel-logistics technology for airlines, cargo, rail, cruise). Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

**Start from a template when one fits.** Nine ready-made starting points live in `templates/<slug>/` (each a `.dc.html` Design Component): **web-app, marketing-site, sales-deck, sales-sheet, case-study, proposal, pricing, fact-sheet, sales-room**. Copy/adapt the closest one instead of starting blank. They load the system via `ds-base.js` and are not self-contained — when the user needs a portable/offline file, produce a self-contained export (inline CSS, fonts, logos, runtime into one `.html`).

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts *or* production code, depending on the need.

## Quick reference

- Brand colors: Navy `#273B6E` (primary), Green `#78BC43` (accent), Ink gray ramp (neutrals)
- Fonts (approved as official): **Mulish** (display/UI), **Questrial** (documents/PPT), **JetBrains Mono** (data)
- Icon system: Lucide, 2px stroke, round caps — no emoji, no PNG icons
- Key motif: the "+" sign from the API logo — large on hero surfaces, as the clear-zone unit, and as co-branding ("API + [Partner]")
- Token file: `colors_and_type.css` — import it to get every variable
- Logos: `assets/api-logo-{navy,green,white}.svg` + `assets/products/<product>-{color,white,navy}.svg` for the 7 product brands (ACES, ACES Rail, Hotel Express, JetRFP, DPAX, MyCrewCare, eInvoicing)
- Graphics: `graphics/` — 39-component shared library (charts, cards, callouts, timelines, diagrams, pricing patterns, social proof, CTAs, deck slides) usable by **every template**, not just the proposal
- Templates: `templates/<slug>/` — nine copyable starting points (see README)
- UI kit: `ui_kits/ops-hub/` — Sidebar, Topbar, KPI, StatusBadge, table patterns

## Standing rules

- **Pricing is always a document (A4 print), never a website.**
- **The Proposal template is technical only — no pricing.** Pricing lives in `templates/pricing/Pricing.dc.html`.
- **The Pricing template is pricing only — never include the technical product/solution description.** That belongs in the Proposal; the pricing doc references the proposal where deeper detail is needed.
- **Green callouts (`branded-callout` / `reading-guide-callout`) are reserved for CLIENT REQUIREMENTS only.** Never use them for our own commitments, SLAs, or claims — those use navy-tinted cards or KPI rows.
- **Visual-asset placeholders only.** Dashed-border slots (`.logo-slot`, `.co-brand-slot`, `.screen-slot`, `.visual-placeholder`) mark missing visual assets — when you see one in a graphic file, swap it for an `<img>` tag. Text / number / label content stays as realistic demo data; the metadata's `source-evidence-required` enumerates what changes per deal.
- No emoji, no marketing fluff. Copy is operational and imperative.
- Use product logos as-is (don't recolor/stretch); `-color` on light, `-white` on dark, `-navy` for one-color contexts.

## Building a proposal

When asked to author a technical proposal:

1. **Start from `templates/proposal/Proposal.dc.html`** — the canonical skeleton (cover, TOC, executive summary, solution overview, implementation). Don't start blank.
2. **Scale the skeleton to match source structure** — the template ships with a 3-section default (Executive Summary, Solution Overview, Implementation), but a source document may have more or fewer. **Match the source's section count exactly** — don't squeeze 5 sections into 3, don't pad 2 into 3. What moves when you add or remove a section:
   - **Section divider page** — copy one of the existing `.page.section-divider` blocks; update `.sd-eyebrow` ("Section · X of N"), `.sd-number`, `h1`, and `.sd-intro`.
   - **Content pages** — at least one `.page` per section (more for sub-sections); each carries the section's eyebrow ("0X · Section Name") in its `.page-header` and `.page-footer`.
   - **TOC rows** — add one `.toc-row` to the `.toc-grid` per section; populate `.toc-num`, `.toc-title`, `.toc-blurb`, the `.toc-subs` pills, `.toc-count`, and the `.toc-page` badge.
   - **Page footers** — renumber every page footer's `NN / total` sequentially; update `total` everywhere (TOC footer, content footers) to match the new page count.
3. **Match source content to the right component** — every piece of source content (paragraph, stat list, process, quote, screenshot) maps to one of the 39 components in the shared `graphics/` library (at project root, usable by every template). Use `graphics/index.json` for machine-readable lookup — each entry documents `source-trigger`, `source-evidence-required`, `insertion`, and `fallback`. Or browse `graphics/index.html` for a visual catalogue.
4. **Mirror, don't reinvent** — when inserting a component, copy its CSS into the proposal's consolidated `<style>` block (under the labelled `graphics/<name>.html` comment) and use the canonical class names and markup verbatim. The graphic files are the source of truth.
5. **Read the in-template hints** — `Proposal.dc.html` has `<!-- ALSO AVAILABLE in graphics/ -->` comments at every major insertion point listing the components that naturally fit there. Use them as your shortcut to the right library entry.
6. **The proposal is technical only** — never put pricing in it. If pricing is needed, point to `templates/pricing/Pricing.dc.html` separately.

## Building a pricing document

When asked to author a pricing document:

1. **Start from `templates/pricing/Pricing.dc.html`** — masthead + commercial-summary lead + savings-hero + pricing-table + feature breakdown + terms. The default 2-page layout fits most deals.
2. **Scale to deal size.** Small deals stay 2 pages. Large deals add `cover-page` + `visual-contents` (TOC) + `section-divider` before each major section — the same way the proposal scales. Pricing's natural sections: Commercial summary → Pricing detail → Payment schedule → Terms &amp; acceptance.
3. **Use the canonical pricing components** (in `graphics/`, "Pricing" category, 4 total):
   - `pricing-table.html`        → line-item service × basis × annual + total (default)
   - `savings-hero.html`         → Before / With API / Savings three-up (place near the top)
   - `payment-schedule.html`     → milestone invoice schedule (drop on a payment page)
   - `volume-tier-table.html`    → consumption pricing with volume bands (transactional deals)
4. **Reuse general graphics where they fit** — `kpi-card-row`, `navy-stat-hero` (single headline figure), `chart-donut` (cost composition), `chart-bar` (TCO Y1/Y2/Y3), `chart-line` (cost over time), `branded-table` (SLA grid / deliverables matrix), `numbered-hl-cards` (themed differentiators).
5. **Pricing is pricing only.** Never include the technical product/solution description — that belongs in the Proposal template. Pricing documents reference the proposal where deeper detail is needed.
6. **Read the in-template hints** — `Pricing.dc.html` has `<!-- ALSO AVAILABLE in graphics/ -->` comments at the major insertion points naming the components that naturally fit there.

## Primary audience

API customers are **airline operations directors, crew schedulers, dispatchers, and finance controllers** — not consumers. Copy is operational and imperative. Never use emoji or marketing fluff.
