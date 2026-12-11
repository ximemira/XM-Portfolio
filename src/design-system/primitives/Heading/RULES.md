---
name: Heading
layer: primitives
status: stable
element: <h1> to <h6>
tokens: [--font-size-hero, --font-size-display, --font-size-h2, --font-size-h3, --weight-heavy, --weight-bold, --line-height-hero, --line-height-display, --line-height-tight, --tracking-tight, --color-text]
a11y: [real heading elements in order, level separate from visual size, lang for French and Spanish titles]
---

# Heading

Every title on the site. Display type does the visual work in this design, so headings are big, heavy and ink.

## Use when
- Any page, section or block title. Headline = the **conclusion** ("Design choices aligned with available resources for best impact"), not the topic.

## Don't use when
- For styled text that is not a heading (use `Text` or `Label`); a heading must introduce a section.
- To make something big: pick the `size`, keep the `level` true to the outline.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `level` | 1 to 6 | required | Semantic outline level. One `h1` per page; never skip a level. |
| `size` | `hero` \| `display` \| `h2` \| `h3` \| `label` | from level (1 = display, 2 = h2, 3+ = h3) | Visual only. `hero` is the landing-page hero. `label` is the small bold caps style for headings that name a block (CRITICAL INSIGHTS). |
| `lang` | string | none | Set on French or Spanish titles. |
| `children` | ReactNode | required | |

## Accessibility contract
- Renders a real `<h1>` to `<h6>`; assistive tech navigates by these.
- Ink on white, mint or yellow only.
- Wrapping uses `text-wrap: balance`; text is flush-left, never centred or justified.

## Do
- Write the conclusion, in 2 or 3 lines at most.
- Use `hero` once, on the landing page.

## Don't
- No outlined or coloured text for real headings (outlined type is a decorative echo, `aria-hidden`).
- Don't pick a level to get a size.

## Related
`Label` (eyebrows and data labels), `EyebrowHeadline` (eyebrow + headline pair)
