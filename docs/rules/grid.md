# Grid Rules — Swiss / International Typographic Style

How to lay out any part of the portfolio. Read with `style.md` (color, type, shape). Tokens and helpers: `src/styles/src/styles/tokens/grid.css`.

Swiss design (Zürich/Basel, 1940s–50s: Müller-Brockmann, Hofmann, Ruder) puts clarity, order and objective communication ahead of decoration. For this portfolio that means: **a visible structure, type as the main graphic element, asymmetry, and generous white space.**

## 1. Principles
1. **One grid per page.** 12 columns, `--grid-margin` page margin, `--grid-gutter` 24px. Every edge (text, image, colour block, rule) lands on a column line. If something sits between lines, move it.
2. **Type is the graphic.** Large, heavy Inter (800) at display sizes does the visual work; do not add ornament to compensate.
3. **Flush-left, ragged-right.** All text. Never centre or justify (already in STYLE-RULES §2).
4. **Asymmetry.** Split layouts are unequal (e.g. 7/5 or 8/4), never 6/6 mirrored. The heavier element is the type; white space balances it.
5. **White space is structure.** Leave at least one empty column per screen. Do not fill gaps with decoration.
6. **Hierarchy by size and weight only.** Few sizes, big jumps (display ≥ 3× body). No colour-only hierarchy.
7. **Objective, not decorative.** No shadows, gradients, rounded cards or drop caps. Rules (lines) only when they separate content, never as ornament.
8. **8px unit.** All spacing is a multiple of 8 (`--grid-unit`).

## 2. Specification
| Token | Value | Notes |
|---|---|---|
| `--grid-cols` | 12 | 4 columns under 720px |
| `--grid-margin` | `clamp(40px, 7vw, 120px)` | Left/right page margin; text starts exactly here |
| `--grid-gutter` | 24px | 16px under 720px |
| `--grid-max` | 1200px | Vertical (case-study) pages only |
| `--grid-unit` | 8px | Spacing: 8 / 16 / 24 / 32 / 48 / 64 / 96 |

Landing page is a **horizontal rail**: each screen is `100vw` wide and uses the same 12-col grid and margin, so edges line up from screen to screen.

## 3. Recipes (by part of the portfolio)

### 3a. Hero / contact screen — type over a background field
- Mint field (`.field-right`) anchored to the right, full height, ~64% wide, bleeding off three edges. Its hard left edge cuts across the headline on a column line.
- The **WaveField** lives inside it as a background layer; fade it toward the type with `.field-fade`. Type has `z-index: 2` and stays ink, flush-left on the page margin.
- Headline: Display 800, `clamp(56px, 8vw, 128px)`, lh 0.95, broken into short lines (name on two lines). Tagline max 520px (~7 columns), button below. Eyebrow arrow-tag above.
- Vertically centred block; no horizontal rule, no second panel. Contact mirrors the hero (field on the left, type right) using the same grid.

### 3b. Section intro (e.g. "Selected Work")
- Label (caps) → headline (conclusion, 2–3 lines, ≤ 8 columns) → body (≤ 65ch, 5–6 columns). Left edge on the margin; leave the right columns empty.

### 3c. Data / proof band
- Full-bleed mint. Stats in an auto-fit row on the grid (min 240px per stat), each with a diamond node on one white line. Number = Display 800, label = body 600 ≤ 260px wide.

### 3d. Cards / project grid
- 12-col: 2-up (6/6) or 3-up (4/4/4) at ≥ 1024px, 1-up below 720px. Equal gutters, equal heights. Card = image on top, label, title, one number. Chamfer, 1px border, no shadow.

### 3e. Case study (vertical)
- Content max `--grid-max`, centred container but **text flush-left inside it**. Narrative 5–7 columns, visual 5–7 columns, alternating the heavy side between sections. Section rail stays at the left margin.
- Overview = 3 × 4 columns (Background / Problem / Aim). Key Takeaways = 4 × 3 columns.

### 3f. Navigation / footer
- Nav height 64px, content on the same margins as the page. Footer repeats the 12-col grid; links in columns, not centred.

## 4. Do / Don't
**Do**: align every edge to a column line · let colour blocks bleed off the page edge · overlap a field and type deliberately (type on top) · keep one dominant element per screen · use unequal splits · test at 1280, 1024, 720.
**Don't**: centre text · mirror 6/6 layouts · add decorative rules or ornaments · use a second grid on the same page · place elements off-grid "for energy" · let wave lines run unfaded under body copy · use more than one background field per screen.

## 5. Checklist before shipping a screen
- [ ] Left edge of all text = `--grid-margin`
- [ ] Every block spans whole columns; gutters equal
- [ ] Spacing multiples of 8
- [ ] Type on top of any field, ink on mint/white, contrast ≥ 4.5:1 (check where wave lines pass under text)
- [ ] Empty space present (≥ 1 free column)
- [ ] Reduced motion: wave static, parallax off
