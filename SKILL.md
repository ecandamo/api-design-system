---
name: api-design-system
description: Use this skill to generate well-branded interfaces and assets for Accommodations Plus International (crew accommodation and travel-logistics technology for airlines, cargo, rail, cruise). Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the GUIDELINES.md file (the full brand narrative) and explore the other available files.

**Companion fact base:** the `api-company-dossier` skill holds the vetted facts about the company — scale figures, client roster, leadership, product capabilities, processes, security/commercial positions, and the always-apply guardrails (correct name, no public-website numbers, retired products, non-clients, confidential terms). When building any API collateral that carries real content, load `api-company-dossier` too: this skill supplies the layout, that one supplies what is true.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

**Start from a template when one fits.** Nine ready-made starting points live in `templates/<slug>/` (each a `.dc.html` Design Component): **marketing-site, sales-deck, sales-sheet, case-study, technical-proposal, commercial-proposal, pricing-sheet, fact-sheet, sales-room**. Copy/adapt the closest one instead of starting blank. They load the system via `ds-base.js` and are not self-contained (this is deliberate — it keeps them reflecting the LIVE design system). When the user needs a portable/offline/emailable file, DO NOT hand-inline: run `scripts/export-template.js <input.dc.html> <output.html> [--pdf <out.pdf>] [--letter] [--deck] [--pages N]`. It renders the template in headless Chromium, inlines the design-system CSS + all local logo/image assets as data URIs, strips the runtime scripts and authoring comments, embeds the self-hosted fonts (already data-URI `@font-face` in `colors_and_type.css` — no network, offline-safe), dedupes any doubly-injected design-system sheet, and QA-gates the result (logo integrity via check-logo.js, unresolved-asset check, Letter page-size with --letter, a **16:9 landscape MediaBox with --deck**, exact PDF page count with --pages N, and a silent-clip check on every .sheet/.page — or every 16:9 slide in --deck mode). Pass --pages with the intended count (fact-sheet 1, sales-sheet 1, pricing-sheet 2, case-study 2, proposals = their page total, **sales-deck = its slide count**) so an overflow can never ship unnoticed. **Decks are 16:9, not US Letter — always export them with `--deck`** (true 960x540pt landscape, one slide per page); shipping a deck through the plain Letter path squishes it onto portrait pages. `--deck` also injects a dormant, self-contained inline **presenter mode** into the portable HTML (press **P** to present: one slide at a time, scaled-to-fit, arrow-key nav, fullscreen; adds nothing to the PDF and doesn't affect the fit gate). The export is a frozen snapshot; re-run it after a design-system change to refresh. Note: export QA checks PORTABILITY + logo + fit, not token purity — templates use inline hex by design, so the doc-skill hex-drift check does not apply here.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts *or* production code, depending on the need.

## Save location

When you export a portable artifact (deck, sales-sheet, fact-sheet, proposal, pricing, case-study), root and domain follow the standing output convention — load it with `skill_view("output-convention")`. API collateral is always the `work/` domain; this skill's leaf is the artifact type (e.g. `work/decks/<topic>-YYYY-MM-DD/`, `work/sales-sheets/...`, `work/proposals/...`). Build there automatically and deliver the PDF inline with `MEDIA:/abs/path/to.pdf`.

## Quick reference

- Brand colors: Navy `#273B6E` (primary), Green `#78BC43` (accent), Ink gray ramp (neutrals)
- Fonts (approved as official): **Mulish** (display/UI), **Questrial** (documents/PPT), **JetBrains Mono** (data) — self-hosted as embedded woff2 in `colors_and_type.css` (no Google-Fonts network dependency; offline-safe). Regenerate with `scripts/build-fonts.js` after changing `assets/fonts/`. **The only sanctioned CDN-font exception is CJK (Chinese/Japanese/Korean) output** — those font families are too large to self-host and are rarely needed, so they load from Google Fonts on demand (see `conventions.md` → Font fallbacks). CJK output is therefore NOT offline-portable; every Latin-script deliverable stays fully self-hosted and offline-safe.
- Icon system: Lucide, 2px stroke, round caps — no emoji, no PNG icons
- Key motif: the "+" sign from the API logo — large on hero surfaces, as the clear-zone unit, and as co-branding ("API + [Partner]")
- Token file: `colors_and_type.css` — import it to get every variable
- Logos: `assets/api-logo-{navy,green,white}.svg` + `assets/products/<product>-{color,white,navy}.svg` for the 7 product brands (ACES, ACES Rail, Hotel Express, JetRFP, DPAX, MyCrewCare, eInvoicing)
- Graphics: `graphics/` — 39-component shared library (charts, cards, callouts, timelines, diagrams, pricing patterns, social proof, CTAs, deck slides) usable by **every template**, not just the proposal
- Charts: **static SVG only** — `graphics/chart-*` and the doc skills' `charts.py`, for print/PDF/exports (canvas doesn't survive an export). Interactive JS charts (Chart.js) are out of scope here — they belong in a future dashboard skill, not the collateral templates. See README "Charts — pick by output medium".
- Templates: `templates/<slug>/` — eight copyable starting points (see README)

## Standing rules

- **Page fit is content-driven — trim the instance, never the template.** The templates are tuned to fit their intended page count (fact-sheet 1, sales-sheet 1, pricing-sheet 2, case-study 2, proposals = their total) with their own content. Real content that runs longer (a title that wraps an extra line, longer paragraphs) can push a copy past a page. After filling a template, run `export-template.js` with `--pages N`; if it fails, tighten spacing/length ON THAT COPY (headers, section padding, paragraph trims) until it passes — do NOT edit the shared template to compensate for one document's content, or you permanently over-tighten it for everyone.
- **Pricing is always a document (US Letter print), never a website.** (All document templates are US Letter, `@page { size: letter }`.)
- **The Technical Proposal template is technical only — no pricing.** Pricing lives in the Commercial Proposal (`templates/commercial-proposal/CommercialProposal.dc.html`) or the Pricing Sheet (`templates/pricing-sheet/PricingSheet.dc.html`).
- **The Commercial Proposal carries pricing + terms but not the technical solution description** — that belongs in the Technical Proposal, which it references. It ends on terms/acceptance; no marketing contact-CTA footer (that lives only on the Pricing Sheet).
- **The Pricing Sheet is a light cost leaflet** — masthead + fee table + terms + a contact-CTA footer. Never include the technical product/solution description; it references the proposals where deeper detail is needed.
- **Green callouts (`branded-callout` / `reading-guide-callout`) are reserved for CLIENT REQUIREMENTS only.** Never use them for our own commitments, SLAs, or claims — those use navy-tinted cards or KPI rows.
- **Visual-asset placeholders only.** Dashed-border slots (`.logo-slot`, `.co-brand-slot`, `.screen-slot`, `.visual-placeholder`) mark missing visual assets — when you see one in a graphic file, swap it for an `<img>` tag. Text / number / label content stays as realistic demo data; the metadata's `source-evidence-required` enumerates what changes per deal.
- **Assets live in the skill; `~/heimdall/resources/` is staging only.** Fonts, logos, graphics — every asset a build reads — lives INSIDE this skill (`assets/`, `graphics/`) so the skill stays portable and self-contained. This design system is the canonical home for API front-end assets; the doc skills and any future dashboard skill are CONSUMERS that inline from here (one copy waterfalls — never a second copy in another skill or a shared folder). `~/heimdall/resources/` is a personal download/staging stash: fine to drop raw source there, but nothing a build reads may depend on it. A shared `~/heimdall/resources/` location is justified only for an asset genuinely used across UNRELATED skills — not for anything API-branded, which belongs here.
- No emoji, no marketing fluff. Copy is operational and imperative.
- Use product logos as-is (don't recolor/stretch); `-color` on light, `-white` on dark, `-navy` for one-color contexts.

## Authoring proposals & pricing documents

This design system supplies the **templates, graphics library, export pipeline, and brand rules** for proposals and pricing docs. It does **not** carry the how-to-author procedure — that lives in the **`api-proposal`** skill, which converts a `.docx`/`.md` source into a branded technical proposal, commercial proposal, or pricing sheet (source-content ingestion, image manifest, dossier fact-reconciliation, component mapping, de-slop pass, export + QA). Load `api-proposal` for that job; it consumes this system's `templates/{technical-proposal,commercial-proposal,pricing-sheet}/`, `graphics/`, and `scripts/export-template.js` with zero copied assets.

The cross-cutting rules still hold and are owned here (see **Standing rules** above): the Technical Proposal is technical-only, the Commercial Proposal carries pricing but not the technical solution, the Pricing Sheet is a light cost leaflet, pricing is always a US-Letter document, and green callouts are reserved for client requirements. `templates/technical-proposal/TechnicalProposal.dc.html`, `templates/commercial-proposal/CommercialProposal.dc.html`, and `templates/pricing-sheet/PricingSheet.dc.html` are the canonical starting skeletons.

## Authoring sales decks

This design system supplies the **template, graphics library, export pipeline, and brand rules** for 16:9 slide decks. It does **not** carry the how-to-author procedure — that lives in the **`api-sales-deck`** skill, which converts a `.md`/`.pptx` source into a branded sales deck as a portable self-contained HTML + a 16:9 PDF (source-content ingestion incl. pptx text/images/speaker-notes, image manifest, dossier fact-reconciliation, component mapping, de-slop pass, export + QA). Load `api-sales-deck` for that job; it consumes this system's `templates/sales-deck/`, `graphics/`, and `scripts/export-template.js --deck` with zero copied assets, and can embed a brand-mode `explainer-graphic` as a single concept slide.

The cross-cutting rules still hold and are owned here (see **Standing rules** above): decks are 16:9 (never US Letter) and always export with `--deck`, and green callouts are reserved for client requirements. `templates/sales-deck/SalesDeck.dc.html` is the canonical starting skeleton.

## Primary audience

API customers are **airline operations directors, crew schedulers, dispatchers, and finance controllers** — not consumers. Copy is operational and imperative. Never use emoji or marketing fluff.
