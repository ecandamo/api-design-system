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
- Templates: `templates/<slug>/` — nine copyable starting points (see README)
- UI kit: `ui_kits/ops-hub/` — Sidebar, Topbar, KPI, StatusBadge, table patterns

## Standing rules

- **Pricing is always a document (A4 print), never a website.**
- No emoji, no marketing fluff. Copy is operational and imperative.
- Use product logos as-is (don't recolor/stretch); `-color` on light, `-white` on dark, `-navy` for one-color contexts.

## Primary audience

API customers are **airline operations directors, crew schedulers, dispatchers, and finance controllers** — not consumers. Copy is operational and imperative. Never use emoji or marketing fluff.
