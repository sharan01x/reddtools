# Redd Tools — Swiss Grid

**Kit #3 of the ReddTools design system series.**

Swiss Grid is the International Typographic Style rebuilt for the browser: one grotesque typeface doing all the work, a strict 12-column grid, flush-left everything, an 8px baseline, and a single signal red. No shadows, no radii, no decoration that isn't information. This is the kit for dashboards, documentation, editorial indexes and product pages that want to look *engineered* rather than styled.

- License: MIT (no attribution required)
- Best for: documentation, data-dense products, editorial indexes, corporate/product sites
- Fonts: Archivo (display + body) + Archivo Expanded (section numerals) + Space Mono (data/figures)
- Live preview: `preview.html` (next to this file)

---

## 1. Principles

1. **The grid is the design.** Every element sits on a 12-column grid with an 8px baseline. If something cannot be placed on the grid, it does not belong on the page.
2. **Objective, not expressive.** Type size, weight and position carry hierarchy. No gradients, no glass, no illustration flourishes. The page should read like a well-set spec sheet.
3. **Flush left, ragged right.** All text is left-aligned. Centred text is banned except in single-line numeric badges.
4. **One accent, used as a signal.** Swiss red (#E30613) marks the active state, the current nav item, links, and nothing else. If everything is red, nothing is.
5. **Hard edges.** Radius 0 on every element. Elevation is expressed by a 1px rule or a #F2F2F2 surface shift, never a shadow.
6. **Grotesque with discipline.** Archivo at 700 for display, 400/500 for text, Space Mono for anything that is data (figures, dates, IDs, code).

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#FFFFFF` | Page background |
| `--paper-alt` | `#F2F2F2` | Alternate rows, inset panels, code blocks |
| `--ink` | `#111111` | Primary text, rules at full strength |
| `--ink-soft` | `#555555` | Secondary text, captions, helper copy |
| `--ink-faint` | `#8A8A8A` | Meta labels, disabled text (≥14px only) |
| `--rule` | `#D9D9D9` | Hairlines, table borders, input underlines |
| `--signal-red` | `#E30613` | Links, active state, focus ring, current marker |
| `--ok` | `#00703C` | Success status only |
| `--warn` | `#B25E00` | Warning status only |

Contrast: `--ink` on `--paper` = 19.0:1 (AAA). `--ink-soft` on `--paper` ≈ 7.4:1 (AAA for large, AA for body). `--ink-faint` ≈ 3.5:1 — meta ≥14px only, never body copy. `--signal-red` on white ≈ 4.6:1 (AA for normal text; do not use red below 16px). Status colours always ship with a text label — colour alone never carries meaning.

## 3. Typography

Fonts (Google Fonts): **Archivo** (400, 500, 700), **Archivo** expanded axis for section numerals (fallback: Archivo 700 with letter-spacing), **Space Mono** (400, 700) for figures and code.

| Role | Type | Size / line-height | Notes |
|---|---|---|---|
| Display | Archivo 700 | clamp(3rem, 7vw, 5.5rem) / 0.95 | Letter-spacing -0.03em, sentence case |
| H2 | Archivo 700 | 40px / 1.05 | -0.02em |
| H3 | Archivo 500 | 22px / 1.25 | -0.01em |
| Lede | Archivo 400 | 20px / 1.5 | `--ink-soft`, max 60ch |
| Body | Archivo 400 | 16px / 1.6 | max-width 68ch |
| Small | Archivo 400 | 14px / 1.45 | `--ink-soft` |
| Label | Archivo 500 | 11px, uppercase, +0.12em | Section markers, table heads |
| Data | Space Mono 400 | 13px / 1.4 | Figures, dates, IDs, code |

Hyphenation off, optical margin alignment on. Numerals: tabular figures (`font-variant-numeric: tabular-nums`) in all tables and stat blocks. No italic in this system — emphasis is Archivo 700.

## 4. Spacing

Base unit **8px** (4px permitted for optical nudges only). Scale: 4, 8, 16, 24, 32, 48, 64, 96, 128.

- Grid: 12 columns, 24px gutter, 24px page margin (16px on mobile)
- Card padding: 24px (16px on mobile)
- Section rhythm: 96px between top-level sections (56px on mobile)
- Type-block gap: heading → lede 16px; lede → body 24px
- Baseline: all vertical rhythm snaps to multiples of 8px
- Container: 1440px max, 1200px for prose-heavy pages, 68ch measure for body copy

## 5. Radius & Shadow

- Radius: **0** — cards, buttons, inputs, images, modals, everything. Square corners are the system's signature.
- No box-shadows. Elevation = 1px `--rule` border or `--paper-alt` background.
- Focus is a ring, not a glow: `outline: 2px solid var(--signal-red); outline-offset: 2px`.
- Images are cropped hard to square or to the column width; no rounded masks.

## 6. Layout

- 12-column grid, `grid-template-columns: repeat(12, 1fr)`, 24px gap, max 1440px.
- Asymmetry is expected: a 7/4 split with one empty column of air reads more Swiss than a 6/6 split. Never centre a block in a 12-col grid.
- Section headers follow one pattern: label above (uplabel), Archivo 700 headline, then a full-width 1px rule.
- Sidebars at ≥1024px take 3 columns, main content 8, one column of whitespace between.
- Tables and stat blocks align to column edges, not to each other's content — edges matter more than centring.
- Page top: a single hairline "index bar" (mono/uppercase) with product name left, section right, red dot for live status.

## 7. Components

- **Card**: white, 1px `--rule` border, radius 0, 24px padding. Hover: border → `--ink`, headline → `--signal-red`. 200ms linear.
- **Stat block**: label (11px uppercase) → figure in Space Mono 32–40px → delta in 13px with ↑/↓ glyph and `--ok`/`--warn`. No colour without the glyph.
- **Buttons**: primary = `--ink` fill, white text, square, 12px×24px padding, 15px Archivo 500. Hover → `--signal-red` fill. Secondary = 1px `--ink` outline, transparent. No pill variants, no radius, no gradient.
- **Links**: `--signal-red`, no underline in nav, 1px underline at 3px offset in prose. Hover → underline removed, text `--ink`.
- **Inputs**: white bg, 1px `--rule` border on all sides (square), 10px/12px padding. Focus: border `--ink` + red outline ring. Labels 11px uppercase above the field.
- **Tables**: full-width, no outer border, 1px row rules, header row `--paper-alt` with 11px uppercase labels, tabular numerals, first column left / numeric columns right.
- **Nav**: horizontal, 11px uppercase Archivo 500, 0.12em tracking; active item gets a 2px `--signal-red` bottom border, not a colour change.
- **Tags**: square, 1px `--rule` border, no fill, 10px uppercase mono. Never pills.

## 8. Icons

- **1.5px stroke, square caps** (Lucide with `stroke-linecap="butt"` or equivalent hand-drawn set), `--ink`, 20px at text size / 24px standalone.
- Arrows for direction, plus/minus for expand, an ↗ glyph for external links — no icon boxes, no circles, no filled icons.
- Icons never carry colour other than `--ink` or `--signal-red` (active nav only).
- Icons are optional. Labels come first; an icon only replaces a label where the meaning is beyond doubt.

## 9. Motion

- Durations: **100ms** (hover colour/border) and **200ms** (panel and state changes). Easing: `linear` — mechanical, not organic.
- Allowed: colour, border-colour, underline and background transitions; a 1px translate on hover is the maximum movement.
- Banned: scale, rotate, bounce, spring easing, parallax, entrance animations, looping effects other than a 2s opacity pulse on a live dot.
- `prefers-reduced-motion: reduce` removes the pulse and all transitions.

## 10. Mobile

- Grid collapses to 4 columns; gutters 16px; page margin 16px.
- Display steps to clamp(2.25rem, 10vw, 3rem); h2 → 28px; body stays 16px.
- Sidebars move above content, never hidden.
- Tables scroll horizontally inside a bordered container; the first column stays put.
- Tap targets ≥44×44px; inputs get 12px vertical padding.
- Section rhythm halves to 56px; rules remain — they carry hierarchy at every width.
- Test at 360px, 390px, 768px, 1024px.

## 11. Accessibility

- Body text AAA (19:1); secondary AAA-large / AA-body; faint ink only ≥14px meta.
- Red is never the only signal: active nav carries a 2px underline, status carries a text label and glyph, errors carry an icon plus message.
- Every interactive element has a visible 2px red focus ring with 2px offset — never `outline: none`.
- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1`, logical heading order, skip link, `lang` set, alt text on every image, `aria-current="page"` on the active nav item.
- Tabular data uses real `<table>` markup with `<th scope>`, never layout divs.

## 12. Inspiration

- Josef Müller-Brockmann, *Grid Systems in Graphic Design* — the source text.
- The Neue Grafik journal (1958–1965) and the Basel/Zurich school posters.
- Swiss Federal Railways (SBB) and Zürich Transit signage systems.
- Braun product catalogues under Dieter Rams — restraint as a feature.
- Modern inheritors: Linear's marketing pages' density, IBM Carbon's flatness, Vercel's monochrome + hard edges.

## 13. Notes

- This kit is the strictest of the three. If a design decision isn't justified by the grid, type or one accent, cut it rather than soften it.
- The single hardest rule to keep is flush-left + ragged-right. Centring anything except a single-line numeric badge breaks the style instantly.
- Red is a signal, not a theme: budget roughly one red element per viewport.
- Pairs badly with photography-heavy layouts (hard crops help); pairs excellently with data, tables, indexes and documentation.
- Prints and exports cleanly: the palette is grayscale-safe and red survives photocopy as a mid grey.
