# API Design System — Conventions

Supplementary guidance for surfaces and edge-cases the core README doesn't cover. Read this alongside `GUIDELINES.md` and `SKILL.md`.

---

## 1. Imagery

API's visual language is **geometry-first, photography-second.** The "+" motif, navy/green palette, dot-grids, and oversized typography do the work imagery normally would. Resist the impulse to add stock photos.

### When photography is OK

| Use case | Treatment |
|---|---|
| **Case study hero** — a real property, real crew, real operational scene | Cool neutral tone · mild contrast · no heavy grading · navy duotone optional |
| **Sales sheet / proposal hero (rare)** — only for specific deals where the visual aids the story | Same treatment; pair with a navy gradient overlay (60% navy on bottom for legibility) |
| **Marketing site about / leadership pages** | Headshots: greyscale, soft contrast, navy-paper backdrop |

### When photography is NOT OK

- Generic stock photos (airport runways, smiling business people, abstract tech imagery) — these are AI-slop tropes; substitute geometry instead
- Hero backgrounds on the marketing landing page — keep the navy + "+" motif
- Inside the ACES or any data-dense UI — photos compete with information
- Anywhere the brand can do the work with type and color

### Image specs

- **Format:** WebP for web, PDF/print-quality PNG or JPEG for documents
- **Aspect ratios:** 16:10 for desktop UI screenshots, 4:3 for general imagery, 1:1 for headshots
- **File naming:** `<context>-<descriptor>-<variant>.webp` (e.g. `case-study-cathay-room-night-1.webp`)
- **Storage:** put project-specific photography under `assets/photography/<project>/`

### Co-branded imagery

When co-branding with a client (sales room, joint case study), use the same "API + [Client]" lockup convention as logos — not blended photography. See `graphics/cover-page.html` for the `.co-brand-slot` pattern.

---

## 2. Print document conventions

All print-oriented templates (`fact-sheet`, `case-study`, `sales-sheet`, `pricing`, `proposal`) share the same US Letter chrome. Mirror this pattern in any new print template.

### Page size & chrome

```css
@page { size: letter; margin: 0; }
.page {
  width: 816px;           /* US Letter portrait at 96dpi */
  min-height: 1123px;
  position: relative;
  overflow: hidden;
  background: #fff;
  break-after: page;
  break-inside: avoid;
}
.page:last-of-type { break-after: auto; }
.page-inner   { padding: 56px 64px; flex: 1; }
.page-header  { display:flex; align-items:center; justify-content:space-between;
                margin-bottom: 40px; padding-bottom: 12px;
                border-bottom: 1px solid var(--border-soft); }
.page-footer  { padding: 0 64px 32px;
                display:flex; align-items:center; justify-content:space-between;
                font-size: 11px; color: var(--ink-400); font-family: var(--font-mono); }
```

### Page header

Left: small eyebrow text "Document type · [Client name]" in mono uppercase tracking-widest. Right: 22px-tall navy API logo. Hairline border-bottom in `--border-soft`.

### Page footer

Left: section breadcrumb ("01 · Executive summary"). Right: page number in `NN / NN` format (current / total). Both mono, low-contrast ink-400.

### Pagination format

- Total page count includes the cover, TOC, and section dividers, even though those don't show a page number themselves.
- Numbered pages start at 01 with the page after the cover (typically the TOC).
- Section dividers are full-bleed navy and don't carry a footer (they're chrome, not content).

### Confidentiality marks

For internal-only or NDA documents, add a confidentiality strip to the cover and a small mark to every page footer.

**Cover treatment** (top-right of cover, above the API logo):
```html
<div class="confidentiality">CONFIDENTIAL · NDA</div>
<!-- CSS -->
.confidentiality {
  position: absolute; top: 32px; right: 64px;
  font-family: var(--font-mono); font-size: 11px; font-weight: 500;
  color: var(--green-500); letter-spacing: 0.12em;
  border: 1px solid var(--green-500); padding: 4px 12px; border-radius: 4px;
}
```

**Per-page footer mark** (left of breadcrumb): add `<span class="conf">CONFIDENTIAL</span>` styled in mono uppercase 9.5px, color `--ink-400`.

### Watermarks

Watermarks (large diagonal "DRAFT", "CONFIDENTIAL", "INTERNAL ONLY" across the page background) are a last resort — they hurt scannability. Use the confidentiality strip pattern above instead. If a watermark is essential:

```html
<div class="watermark">DRAFT</div>
```
```css
.watermark {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  pointer-events: none; user-select: none; z-index: 0;
  font-family: var(--font-display); font-weight: 800;
  font-size: 180px; letter-spacing: 0.04em;
  color: var(--ink-200); opacity: 0.35;
  transform: rotate(-22deg);
}
.page-inner, .page-footer { position: relative; z-index: 1; }
```

Use a **muted** watermark (light ink + low opacity) — never red, never high-contrast.

---

## 3. Multi-language considerations

API is global. While most outputs are in English, plan for:

### Text expansion

Romance languages (French, Spanish, Portuguese) typically run 20–30% longer than English. German can run 35%+. Set max-widths conservatively; let `text-wrap: pretty` and `text-wrap: balance` do their job.

- KPI labels: rely on `font-size` flex via clamp() rather than fixed sizes
- Card heights: avoid fixed heights on `.hl-card`, `.module-card`, `.kpi`
- Button widths: never fix button widths; let them grow with content

### Font fallbacks

The Mulish + Questrial + JetBrains Mono stack covers Latin, Latin Extended, Cyrillic, and Vietnamese. For other scripts, the existing `--font-sans` fallback chain (`ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`) handles graceful degradation.

For CJK (Chinese, Japanese, Korean) output, add to the head:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC&family=Noto+Sans+JP&family=Noto+Sans+KR&display=swap">
```
Then extend the font stacks:
```css
--font-sans: 'Mulish', 'Noto Sans SC', 'Noto Sans JP', 'Noto Sans KR', ui-sans-serif, system-ui, sans-serif;
```

> **Sanctioned exception to the self-hosted-fonts rule.** The design system's standing rule is
> self-hosted woff2 only, no Google-Fonts CDN (offline-safe). CJK is the **single, deliberate
> exception**: the Noto Sans CJK families are tens of MB each — too large to embed, and CJK output
> is rare — so they load from the CDN on demand. The tradeoff is explicit: **a CJK deliverable is
> NOT offline-portable** (it needs network for the font). This applies ONLY to CJK; never reintroduce
> a Google-Fonts `@import`/`<link>` for the Latin brand fonts (Mulish, Questrial, JetBrains Mono) —
> those are always self-hosted. `export-template.js` already leaves Google-Fonts links in place and
> does not flag them, so a CJK export keeps this link intact by design.

### RTL preparation (Arabic, Hebrew)

When an RTL output is needed:
- Set `dir="rtl"` on `<html>`
- Use logical CSS properties (`padding-inline-start`, `margin-inline-end`, `border-inline-end`) wherever possible — already partially in place in `colors_and_type.css`
- Mirror directional decorations: the "+" motif is symmetric (works as-is), but chevron icons, sparkline tail directions, and timeline rails need to flip
- Date and number formatting: use `Intl.DateTimeFormat` / `Intl.NumberFormat` with the target locale

RTL is **not** a one-line change — budget a layout pass on each template.

---

## 4. Product brand iconography

The 7 product brands (ACES, ACES Rail, Hotel Express, JetRFP, DPAX, MyCrewCare, eInvoicing) **share the API icon system** — Lucide, 2px stroke, round caps, `currentColor`. They do not have their own icon vocabularies.

What's product-specific:

| Product | Logo asset | Distinguishing motif | Context |
|---|---|---|---|
| **ACES** | `aces-{color,white,navy}.svg` | Wordmark with green underline + | Core operations platform |
| **ACES Rail** | `acesrail-{color,white,navy}.svg` | ACES wordmark + "Rail" — same underline | Rail-operator edition |
| **Hotel Express** | `hotelexpress-{color,white,navy}.svg` | — | Corporate and leisure travel |
| **JetRFP** | `jetrfp-{color,white,navy}.svg` | — | Hotel sourcing & rate negotiation |
| **DPAX** | `dpax-{color,white,navy}.svg` | — | Disrupted-passenger |
| **MyCrewCare** | `mycrewcare-{color,white,navy}.svg` | — | Crew-facing mobile app |
| **eInvoicing** | `einvoicing-{color,white,navy}.svg` | — | Billing & reconciliation |

### Rules

- Product logos render alongside content that's *about that specific product* — see `graphics/product-header.html`.
- Inside a product's own UI surface (e.g. inside ACES), the product wordmark sits in the top-left of the chrome — never in the page body.
- When two or more products are discussed together (e.g. "ACES + JetRFP"), use the "+" motif as the separator with each logo at equal height.
- Never combine a product logo with a generic Lucide icon stacked or side-by-side; the logo is the identifier.
- Never resize a product logo below 18px high (legibility floor) or above the API mark's height in the same context.
