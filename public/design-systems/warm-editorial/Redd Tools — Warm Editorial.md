# Redd Tools — Warm Editorial

**Kit #2 of the ReddTools design system series.**

Warm Editorial is a serif-led, print-inspired system built for long reading: paper tones, one deep ink red, generous line-heights, and rules instead of shadows. Swap out the glassmorphism and neon — this is the kit for blogs, essays, documentation with a voice, and product sites that want to feel *published*, not generated.

- License: MIT (no attribution required)
- Best for: editorial sites, journals, long-form docs, quiet SaaS landing pages
- Fonts: Fraunces (display) + Source Serif 4 (body) + IBM Plex Mono (labels)
- Live preview: `preview.html` (next to this file)

---

## 1. Principles

1. **Read first.** Every decision optimises 20-minute reading sessions: 17px/1.7 body, measured line lengths, ragged-right. Decoration never competes with the paragraph.
2. **Print metaphors, web behaviour.** Paper tones and horizontal rules come from print; hovers, focus rings and responsive type stay fully native.
3. **One loud colour.** Deep ink red (#B3301F) is the only saturated hue. It marks links, focus, and the current state — nothing else gets colour.
4. **Rules, not shadows.** Separation is expressed with 1px ink lines (like a newspaper page), not drop shadows. Elevation does not exist in this system.
5. **Serif carries personality, mono carries structure.** Fraunces at display sizes gives the page its voice; Plex Mono uppercase labels act like magazine folios and section markers.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#FAF6EF` | Page background |
| `--paper-raised` | `#F3EDE2` | Raised surfaces, code blocks, table stripes |
| `--ink` | `#1F1B16` | Primary text |
| `--ink-soft` | `#5A5248` | Secondary text, captions |
| `--ink-faint` | `#8C8275` | Tertiary text, meta labels |
| `--rule` | `#E0D7C8` | Hairline rules and borders |
| `--ink-red` | `#B3301F` | Links, focus, active states, "live" markers |
| `--moss` | `#4E6B4E` | Success status only |
| `--amber` | `#C08A2D` | Warning status only |

Contrast: `--ink` on `--paper` ≈ 14.8:1 (AAA). `--ink-soft` on `--paper` ≈ 7.0:1 (AA even for small text). `--ink-faint` is for ≥14px meta only (≈4.5:1). `--ink-red` on paper ≈ 5.9:1 (AA). Never use red or amber for body text.

## 3. Typography

Fonts (Google Fonts): **Fraunces** (display, 400 + 600, optical size on), **Source Serif 4** (body, 400 + 400i + 600), **IBM Plex Mono** (labels, 400 + 500).

| Role | Type | Size / line-height | Notes |
|---|---|---|---|
| Display | Fraunces 600 | clamp(2.75rem, 6vw, 4.5rem) / 1.05 | Tight letter-spacing (-0.01em) |
| H2 | Fraunces 600 | 30px / 1.2 | |
| H3 | Fraunces 600 | 22px / 1.3 | |
| Lede | Source Serif 4 400 | 21px / 1.6 | Section intros |
| Body | Source Serif 4 400 | 17px / 1.7 | Max-width 66ch |
| Small | Source Serif 4 400 | 14px / 1.5 | `--ink-soft` |
| Label | Plex Mono 500 | 11px, uppercase, +0.1em tracking | Section markers, folios |

Link style in body copy: `--ink-red`, 1.5px underline with 3px offset; hover removes the underline. Drop caps are optional for essays (3-line, Fraunces).

## 4. Spacing

Base unit **4px**, scale: 4, 8, 12, 16, 24, 32, 48, 64, 96.

- Card padding: 24px (16px on mobile)
- Section rhythm: 80px between top-level sections (48px on mobile)
- Type-block gap: heading → lede 16px; lede → body 32px
- Container: max-width 720px for prose, 1100px for grids; page gutter 24px
- Measure: body copy never exceeds 66ch

## 5. Radius & Shadow

- Radius: **0** on cards, sections, images and tables (print = square). Only `--radius-pill` (9999px) exists, for tags/buttons where an oval reads as editorial.
- No box-shadows anywhere. Separation = 1px `--rule` borders and background shifts (`--paper` → `--paper-raised`).
- Focus ring replaces shadow thinking: `outline: 2px solid var(--ink-red); outline-offset: 2px`.

## 6. Layout

- Single-column prose core (720px) with optional asymmetric side column at ≥1024px (side notes 260px, floated into the right margin like a magazine).
- Grids (cards, gallery): `repeat(auto-fill, minmax(280px, 1fr))`, 24px gaps, aligned to top.
- Section headers open with a mono kicker label above a Fraunces headline, closed with a full-width 1px rule.
- Newspaper folio: running mono header (issue / section / page-style label) at the very top of the page.

## 7. Components

- **Card**: `--paper-raised`? No — cards sit directly on `--paper` with a 1px `--rule` border and square corners. Hover: border darkens to `--ink-soft` and the headline shifts to `--ink-red`. 200ms ease.
- **Article teaser**: kicker (mono) → Fraunces headline → serif dek → thin rule. No images required.
- **Buttons**: primary = ink block (#1F1B16 bg, paper text, square); secondary = 1px ink outline. Pill variant for tags. Hover on primary: background → `--ink-red`. Never gradient buttons.
- **Links**: red + underline in prose; nav links are mono, underline on hover/active.
- **Inputs**: transparent bg, bottom border only (1px `--rule`, darkens to ink on focus, red outline ring for keyboard focus). Labels serif 14/600.
- **Blockquote**: 2px left rule in `--ink-red`, Fraunces 20px, no quotation background.
- **Tables**: full-width, 1px outer rule, 1px row rules, header row in mono 11px uppercase.
- **Tags**: mono 10px uppercase, pill, 1px rule border, no fill.

## 8. Icons

- Use a **1.5px stroke outline** set (Lucide or hand-drawn equivalents), `--ink` coloured, 20–24px.
- Icons are functional only (close, arrows, external-link). No decorative filler icons; illustration is handled by photography or woodcut-style engravings at most.
- External links get a small ↗ glyph, not an icon box.

## 9. Motion

- Durations: **150ms** (hovers, underlines), **250ms** (card borders, colour shifts). Easing: `ease`.
- Allowed: colour/border transitions, underline growth, subtle translateY(-1px) on card hover.
- Banned: parallax, scroll-jacking, looping animations, entrance keyframe sweeps. The page should feel *settled*, like a printed page. One exception: a slow (3s) blinking cursor-style dot may mark "live" status.

## 10. Mobile

- Type scale steps down one notch: display → 34px, h2 → 26px, body stays 17px.
- Side-notes collapse inline below the paragraph they annotate.
- Tap targets ≥44px; bottom-border inputs get 12px vertical padding for touch.
- Prose gutter 20px; grids collapse to single column; horizontal rules remain — they carry the hierarchy on small screens.
- Test at 360px, 390px, 768px.

## 11. Accessibility

- Body contrast AAA (14.8:1); secondary AA+. Faint ink only for ≥14px meta.
- All coloured text passes 4.5:1; red used for status is paired with a text label or shape (never colour alone).
- Visible focus: 2px `--ink-red` outline + 2px offset on every interactive element — keyboard focus is a first-class feature, not an afterthought.
- Respect `prefers-reduced-motion`: drop the translateY hover and the live dot pulse.
- Semantic reading order, single `h1` per page, jump-to-content link, lang attribute set, alt text on every image.

## 12. Inspiration

- The New York Times and The Guardian feature pages — hierarchy via weight and rules.
- Stripe Press — serif-led publishing with web-native spacing.
- Frank Chimero's essays; The Verge's long-form features.
- Vintage Penguin paperback covers — restraint, one accent, typographic covers.
- Semplice portfolio sites that mix mono labels with serif display.

## 13. Notes

- Pairing tip: this is the anti-thesis of kit #1 (Technical Minimalism). Use it when the page's voice is narrative; use kit #1 when it's instrumental.
- The single-accent rule is the hardest to keep — if a second accent colour seems necessary, the problem is usually hierarchy, not colour. Add weight (Fraunces 600) or a heavier rule instead.
- Print/export-friendly: the palette survives grayscale print cleanly (red ≈ 33% grey).
