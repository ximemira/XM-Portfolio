# Illustration Style — Ximena Miranda Portfolio

How to draw SVGs that look like they belong to the deck. Starter files: `assets/illustrations/*.svg`. Palette and shape tokens: `style.md`.

## Principles
Flat, geometric, diagrammatic. Illustration explains structure (flows, layers, relationships, before/after); it never decorates. Every drawing should still read in monochrome.

## Palette (only these)
`#40FFC0` mint · `#D5FFF0` mint tint · `#33FFB8` mint bar · `#FFDE03` yellow · `#E0245E` crimson · `#101010` ink · `#FFFFFF` white · `#9aa3a0` neutral grey (read-only nodes). No gradients, shadows, opacity effects (except 0.0–1.0 fills for duotone overlays).

## Geometry
- Angles: **0°, 45°, 90°** only. Collages/sheets may tilt **−30°**; isometric stacks use 30°.
- **Chamfered rectangles** (45° cut corners, cut = 8–16px at 1× scale) for screens, cards, chips, speech bubbles. No rounded rectangles.
- Circles only for flow nodes and avatars. **Diamonds** for decisions, bullets, timeline nodes, line end-caps.
- Stroke **2px** (1.5px for small elements), `stroke-linejoin: miter`, `stroke-linecap: butt`. Stroke color: ink on light grounds, white on mint.
- Connectors: orthogonal with right-angle elbows; avoid crossing; arrow = filled triangle (8–10px) or ◇ end-cap. Solid = default path, dashed (6 4) = loop/alternative, thick (3px) = primary path.
- Grid: draw on an 8px grid; align edges; equal gutters.

## Grammar of objects
| Concept | Drawing |
|---|---|
| Screen / page | Chamfered rect, mint tint fill, ink stroke; label bottom-left, 14px 600 |
| Screen stack | 3 offset copies (+6px,+6px), back ones lighter |
| Group / phase | Larger mint chamfered container with label top-left (Introduction / Navigation / Immersion) |
| User action | Mint circle (Ø 40–56) + 2-line label inside, 11–12px |
| Step / system | Yellow circle |
| Start / end / key moment | Crimson circle, white label |
| Read / info | Grey hexagon |
| Decision | Yellow diamond with 1-word label |
| Document types | 20px glyphs on a tint chamfer: audio, video, text, image |
| Layers / hierarchy | 3 isometric parallelograms (30°) stacked with 12px gaps, mint tints, label right with a thin leader line |
| Wireframe sheet | Tint rect; boxes with an X = image; parallel 2px lines (hatched text) at 60% width variance; dark mint for heavy blocks |
| Paragraph | 3–6 parallel 2px lines, last line shorter |
| Person / avatar | Plain circle + shoulders arc, no face |
| Speech / help bubble | Chamfered rect, tail = one 45° corner cut with a small ◇ |
| Before → After | Two sheets with a yellow triangular arrow between; "BEFORE / AFTER" labels in 12px 800 caps |
| Value × Effort | Two white double-ended arrows crossing at the centre, chamfered chips in tint |
| Timeline | 2px line with ◇ nodes every n px, labels under |
| Highlight | One rotated yellow **outline** frame (3px, no fill); at most one per drawing |
| Negative note | One crimson ▼ with ≤ 4-word note |

## Hatching (texture without shadows)
- **Depth:** give every stacked layer/sheet a **front-edge thickness of 8–10px filled with dense 45° hatch (1px/2px)** + 2px ink outline. Top face stays flat colour.
- **Text:** paragraphs are 2px horizontal lines (4px gap), last line 40–60% length.
- **Images:** box with X (2px). **Decorative block:** 45° hatch 1px/4px (deep green on mint, ink on tint), max one per drawing.
- **Alternatives/loops:** dashed or dotted line (the linear form of hatching); dashed lines end in a **hollow ◇**, solid lines in a solid **◆** (relationship lines) or a filled arrowhead (flow direction).
- SVG: define patterns in `<defs>` with `patternTransform="rotate(45)"` (see `assets/patterns.svg` and `assets/illustrations/layer-stack.svg`). Starter files: `layer-stack`, `wireframe-sheet`, `hatch-swatches`.

## Overlap & clearance
Nothing may touch or cross an axis, arrow, or label unless it is *meant* to join it (a connector landing on a node). Reserve gutters: ≥ 16px between chips and axes, ≥ 8px between chips; an arrow-tag sits **on top of** its bar and the bar starts under the tag tip; two axes merge into one white plus (same fill, no stroke) instead of overlapping outlines.

## Composition
- One idea per drawing. 5–12 elements. Whitespace ≥ the gutter.
- Landscape 16:9 or 4:3 viewBox; content centered with 24px padding.
- Text inside art: Inter, ≥ 12px at final size, ink on tint/mint/yellow, white on crimson only at ≥ 14px bold. Text goes in real `<text>` (not outlined) and a `<title>`/`<desc>` describes the figure.
- On a mint band: strokes white or ink, fills tint/white/yellow; on white: strokes ink, fills mint/tint/yellow.

## Duotone for photos and documents
Convert to grayscale → map to mint (`#40FFC0`) highlights / dark green (`#14342B`) shadows (or CSS `filter: grayscale(1)` + mint `mix-blend-mode: multiply` overlay). Optional: crop inside a 45°-rotated square frame with a yellow outline.

## Don't
Rounded blobs · 3D or isometric *cubes* · hand-drawn sketch look · outline-icon libraries recoloured randomly · emoji · more than four fills in one drawing · drop shadows · gradients · decorative confetti · faces.
(The wave field and the project's own brand "pie" blocks are the only organic curves allowed.)

## SVG skeleton
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-labelledby="t d">
  <title id="t">Short name</title><desc id="d">What the figure shows</desc>
  <!-- Chamfered box x=20 y=20 w=200 h=120 cut=12 -->
  <path d="M32 20H208L220 32V128L208 140H32L20 128V32Z"
        fill="#D5FFF0" stroke="#101010" stroke-width="2" stroke-linejoin="miter"/>
  <text x="34" y="50" style="font:600 14px Inter,Helvetica,Arial,sans-serif" fill="#101010">Label</text>
</svg>
```
Chamfer path for a box at (x, y), size w × h, cut c: `M x+c y H x+w-c L x+w y+c V y+h-c L x+w-c y+h H x+c L x y+h-c V y+c Z`.
Working examples: `assets/illustrations/` (`sitemap`, `layer-stack`, `flow-legend`, `before-after`, `help-bubble`, `value-effort`).

## Prompting recipe (when asking Claude for a new illustration)
"Draw an SVG following `docs/rules/illustration.md`: [concept], [3–8 named elements], on [mint/white], 640×360. Use only palette colors, chamfered boxes, diamond end-caps, orthogonal connectors, 2px mitered strokes, one yellow highlight max."
