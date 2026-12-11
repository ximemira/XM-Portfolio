# Style Rules — Ximena Miranda Portfolio

The taste brief. Read this **before** building any page. Content structure and voice live in `content.md`; SVG illustration rules live in `illustration.md`. Layout and grid rules (Swiss/International Typographic Style): `grid.md`. Tokens: `src/styles/tokens/color.css`, `src/styles/src/styles/tokens/typography.css`, `src/styles/tokens/shape.css`, `src/styles/src/styles/tokens/grid.css`.

Source of taste: the Canva deck (`XM-UXPortfolio2024.07.15.pdf`, 31 slides). The web version keeps its look and drops its readability flaws.

## 0. One-line summary
Flat, bold, geometric research-report: a **mint ground**, a **yellow structural rail**, **chamfered boxes**, **diamond markers**, **orthogonal connectors**, heavy neo-grotesque type, evidence everywhere. No shadows, no gradients, no ornament that doesn't carry information.

## 1. Color
| Token | Hex | Role |
|---|---|---|
| `--mint` | #40FFC0 | Dominant **ground**: section bands, covers, impact blocks, diagrams |
| `--mint-tint` | #D5FFF0 | Cards, alternating columns, chips sitting on mint |
| `--mint-bar` | #33FFB8 | Swimlane bars, second mint fill |
| `--yellow` | #FFDE03 | **Structure**: section rail, arrow-tags, key/value summary rows, diamonds, highlight frames |
| `--crimson` | #E0245E | **Only** negative / stop: ▼ cons, process start/end nodes, errors |
| `--ink` | #101010 | All text on mint, yellow, white |
| `--white` | #FFFFFF | Reading surface; connector lines on mint |
| `--dark-accent` | #14342B | **Line/hatch colour on mint only** (wave lines, hatch blocks, edges). Not a ground: no dark sections |
| `--color-text-negative` | #B3123F | Crimson **text** on white/tint (passes 4.5:1) |

Proportions on a case-study page: mint ≈ 50%, white ≈ 30%, yellow ≈ 10%, dark/ink/crimson ≈ rest.

**Do**
- Put black ink text on mint, yellow and white. Always.
- Use mint tint to layer (card on mint, alternating column), not shadows.
- Use yellow for *structure* (rail, tag, rows), mint for *ground*.
- Keep crimson for negative meaning only.

**Don't**
- No white or mint text on mint/white for anything that must be read (≈1.4:1). The deck does this; the web must not.
- No mint or yellow link text on white. Links: ink, underlined; hover = thicker underline.
- No gradients, drop shadows, glows, glassmorphism, or more than one extra hue. (Project artwork may carry its own palette *inside* its image frame.)
- Don't use yellow on mint for text or thin lines; yellow is a fill on white/mint.
- Mint value note: the original system used #1DD7B0 as a "refined mint for better contrast"; the deck's #40FFC0 is lighter, so text on mint is **always ink**, never white.
- Don't use crimson decoratively.

## 2. Type
Inter (stand-in for the deck's Helvetica/Arial). Hierarchy by **weight and size, not color**.

| Role | Spec | Use |
|---|---|---|
| Display | 800–900, 40–72px, tracking −0.02em, lh 1.05, ink | Page/cover title, takeaway headlines |
| Headline | 800, 28–40px, ink | Section headline stated as the **conclusion** |
| Eyebrow | 700, 15px, gray-500 + section name in ink | "Case study 1 – Feature prioritization" |
| Label | 800, 12–13px caps, tracking 0.08em | BACKGROUND, AIM, IMPACT, FINDINGS, DATA SOURCES |
| Lead | italic 500, 20px | Intro line under a heading ("This method combines…") |
| Body | 400, **18px (never < 16px)**, lh 1.65, ragged-right, max 65ch | All paragraphs |
| Key phrase | 700 inline, 2–3 per paragraph max | Evidence, outcome |
| Outlined display | 900, ≥32px, mint fill + white stroke | **Decorative only** (see below) |
| Rail label | 800, rotated 90°, in yellow rail | Section name (Overview, Exploration…) |

**Outlined subtitles** (deck signature on "Background", "Problem", "Aim", "Findings"): allowed as a decorative echo ≥32px on a *white* page section, with the real heading in ink beneath/inside it (`aria-hidden` on the decorative copy). Never for body, labels, links, or on mint backgrounds.

**Do**: left-align, ragged-right, rem units, real hyphenation off, numerals tabular for stats. **Don't**: justify, manually hyphenate, center paragraphs, use < 16px for reading text, mix a second typeface, use all-caps for sentences.

## 3. Shape & markers
- **Chamfer, not radius.** 45° cut corners (`--chamfer` 8/12/20px) on cards, chips, nodes, personas, comparison panels. Buttons and tags may keep the 2px radius. No pill shapes, no circles except icon badges and flow nodes.
- **Arrow-tag** (yellow pentagon pointing right): tools, team size, credentials, case-study index ("Case study 1/3"), swimlane row labels.
- **◆ diamond** = list bullet / timeline node / decision. **▲ mint** = pro / finding positive. **▼ crimson** = con / issue. **▶** = lesson arrow in Insight lists (*Bold concept ▶ consequence*). Always pair with text; never color alone.
- **Yellow ▼** big triangle = "therefore / synthesis". **Yellow arrow** = before → after.
- **Connectors:** thin (2px) orthogonal lines with right-angle elbows; white on mint, ink on white. **Terminals:** relationship/timeline lines end in a **diamond** — solid ◆ for a solid line, hollow ◇ for a dashed line (original design-system rule). User-flow sequences use a small filled **arrowhead** (as in the flow key). Axes (value/effort) are white double-headed bars. Never mix terminals on one line.
- **Arrow-tag + bar stacking:** the tag is the top layer. A swimlane bar starts *under* the tag (12px overlap = the tag's tip) and has its own arrowhead; tag and bar never share an outline; rows are 30px with a 4px gap; ◆ markers sit on the row centre-line at column centres.
- **Nothing overlaps an axis or a label.** In grids (value/effort, matrices) reserve gutters for axes; chips and text keep ≥ 16px clearance from them.
- **Strokes & rules:** 1px gray-200 on white; 2px white/ink in diagrams. No double borders.

## 3b. Hatching
Hatching is the deck's texture — it replaces shadows and gradients.
| Use | Spec |
|---|---|
| Depth / thickness (edge of a stacked layer or sheet) | dense 45°, 1px / 2px, ink |
| Decorative block (corner of a collage, empty area) | standard 45°, 1px / 4px; deep green `#14342B` on mint, ink on tint, yellow on white |
| Paragraph placeholder in wireframes | 2px horizontal lines, 4px gap, last line shorter |
| Image placeholder | box + X, 2px |
| Dotted connector (alternatives) | 2px dots, 4px gap (line analogue of hatching) |
Rules: never under real text, never in buttons or inputs, never as a full-section background, one decorative hatch block per illustration. Tokens: `src/styles/tokens/pattern.css` and `src/styles/hatch.css` (`.hatch`, `.hatch-dense`, `.hatch-text`, `.hatch-x`, `--hatch--deep|yellow|white`); SVG: `assets/patterns.svg`.

## 4. Layout
- **Section rail:** left vertical bar (`--rail-width` 72px, yellow; mint on showcase/brand slides) with the section name rotated 90°, bold ink; sub-label in white outlined type below it. On mobile it collapses to a top bar. Rail names = Stepper steps: **Overview · Exploration · Definition · Brand identity · Testing · Impact**.
- **Full-bleed bands** (mint) separate sections and carry impact/takeaway content. Alternate white ↔ mint; never two mints in a row without a rail or rule.
- **Grids:** follow `grid.md` (Swiss grid: 12-col, `--grid-margin`, 24px gutter, 8px unit, asymmetric splits). 12-col, content max 1200px; 3-column Overview (Background / Problem / Aim); 2-column split (narrative | visual); 4-column Key Takeaways; 5-up comparison.
- **Whitespace:** 64–96px between sections, 24–32px between blocks. Dense, but never cramped: one idea per block.
- **No cards with shadows.** A "card" is a chamfered box, a tint fill, or a 1px rule.

### Page recipe (case study)
1. **Cover:** mint chevron/hexagon polygon with device mockup (duotone), title block right: name or project in heavy black, subtitle (outlined decorative + ink real text), yellow arrow-tag credential/"Case study N/3", date.
2. **Overview (yellow rail):** opening question headline → summary key/value table (yellow rows) → 3 columns Background / Problem / Aim (arrow-tags for tool + team under column 1) → full-bleed mint **My impact** band: 4–5 diamond nodes on a white line, one phrase each.
3. **Exploration (rail):** Goals ↔ Methods with connector brackets; comparison matrix (alternating tint columns, ▲▼ lists) + feature swimlane; Findings + Data sources.
4. **Definition (rail):** Value × Effort grid; user scenario / engagement process; sitemap & flow diagram with key; low-fi collage; expert test findings.
5. **Brand identity (mint rail):** adjectives, logo, palette block, type, components — project artwork shown inside neutral frames.
6. **Testing (rail):** method table + stat tiles, mint-duotone photos, ▲▼ Findings.
7. **Impact & Learnings:** Insight list, Strategic contribution, Actionable frameworks, Bottom-line; closes with **Key Takeaways** mint band, 4 columns, bold lead + one sentence.
8. **Footer / next case + NDA note** (flat mint, or white with a mint panel).

The **Stepper** (sticky) mirrors the rail names and replaces the deck's "n · 31" counter.

## 5. Imagery
- Source documents, wireframes, paper prototypes, photos of work-in-progress → **mint duotone** (mix-blend-mode multiply on mint, or pre-processed).
- Final UI screens shown **true color** in a laptop/browser frame or a single large crop. The cover laptop is allowed a mint tint.
- **Collage:** 3–6 screens rotated ≈ −30°, overlapping, top-left → bottom-right, labels in white 700 on a mint scrim.
- **Highlights:** rotated yellow outline frames (2–4px, no fill) over screenshots; one crimson ▼ callout max.
- Captions: 14–15px, ink, below or in a white label.
- Alt text on every image; decorative waves `aria-hidden`.

## 6. Motion
Moved to `motion.md`.

## 7. Accessibility overrides
Moved to `accessibility.md`.

## 8. Proofreading (no typos carried over)
The decks contain slips. Never copy text directly from the PDFs. Build copy from `docs/source-material/portfolio-context.md` + `content.md`, then spell-check. Known errors to avoid: *portrais*, *Resercher*, *Explortation*, *referece*, *answere*, *informatinos*, *COLLACTIONS*, *harrassers*, *fonction* (EN), *Stem conflictive*, stray `¡` bullets, "Case study 1" labels on other cases, decimal commas (2,25 → 2.25).

## 9. Dos & Don'ts (quick list)
**Do**: mint ground + ink text · yellow rail + arrow-tags · chamfered boxes · diamond bullets · ▲▼ with words · orthogonal connectors · conclusion-headlines · numbers beside every claim · duotone for working docs · one highlight per image · reduced-motion fallback.
**Don't**: shadows · gradients · rounded cards · white/mint text on mint · centered or justified paragraphs · text < 16px · emoji · more than two accent hues · stock photography · decorative icons without meaning · slide counters · copying deck text without proofreading.

## 10. Appendix — where the current site diverges from the deck taste
(Not changed; flagged for later.)
- Hero: now a full-height mint field with the wave behind the type (Swiss grid, `grid.md` §3a). Contact still uses the older contained chamfered panel; update to match.
- (history) Hero and contact: dark-accent grounds were replaced by a white page + mint chamfered wave panel (cover recipe). `--dark-accent` is now only a line/hatch colour on mint.
- Rounded 8px mock cards with drop shadow (`--radius-lg`, `--shadow-medium`) and 2px ink borders on the "under construction" illustration → chamfers, no shadow.
- `a { color: var(--mint) }` on white (case-study page) fails contrast → ink + underline.
- Stepper active state uses `--dark-accent`; deck language = yellow rail + mint/ink (still to change; `--dark-accent` is no longer a ground).
- Focus ring token was mint (invisible on mint); now ink.
- Mint value was inconsistent (#3FEEB0 / #1DD7B0 / deck #40FFC0); unified to #40FFC0.
