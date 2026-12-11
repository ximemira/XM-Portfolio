---
name: ProjectCard
layer: patterns
status: beta
element: <article> with the title as a link
tokens: [--gray-100, --space-2, --space-3, --space-12, --focus-ring-offset]
a11y: [one keyboard link named by the visible title, a hidden cover link for mouse and touch, title is a real heading, still image has alt, animated image is decorative and hidden under reduced motion, focus ring drawn inside the card, ink text on white or tint caption]
---

# ProjectCard

A linked card for a project. It owns no look of its own: it composes `Figure`, `ChamferCard`, `ArrowTag`, `Heading`, `Text`, `StatTile` and `Stack`, and every part can be switched off. The landing page uses all parts; a list of related work can use the title alone.

## Use when
- Listing the 4 selected projects on the landing page (`layout="overlay"`).
- Listing related work, or any set of case studies, at the end of a page (`layout="stacked"`).

## Don't use when
- The target is not a page: use `Button` or `Link`.
- You need a second link inside the card. The whole card is already one link.
- The project has no number yet and you want to show one: leave `impact` out, do not invent it.

## Variants and props
Content (all optional except `href` and `title`):

| Prop | Type | Notes |
|---|---|---|
| `href` | string | The page it opens. |
| `title` | string | Project and what was done. It is the link text. |
| `index` | string | "01". Generate from list order. |
| `problem` | string | One or two sentences. |
| `impact`, `impactLabel` | string | Number with unit, and what it measures. Both needed to show. |
| `cta` | string | Default "View case study". |
| `image`, `alt`, `motion` | string | Still, its description, and an optional GIF for hover and focus. |
| `level` | 2 \| 3 | Heading level of the title. Default 3. |
| `lang` | string | French or Spanish cards. |

Switches (all default to `true`; content is kept when off): `showImage`, `showMotion`, `showIndex`, `showProblem`, `showImpact`, `showCta`.

Layout: `overlay` (caption on a full-bleed image; the card fills its parent, so give the parent a size) or `stacked` (image above, caption on a tint card below).

## Accessibility contract
- The title is a real link inside a real heading, so its accessible name equals its visible text (WCAG 2.5.3 Label in Name; the browser axe check enforces it).
- A second, empty cover link makes the whole card clickable for mouse and touch. It is `aria-hidden` and `tabindex="-1"`, so keyboard and screen readers meet one link per card.
- The visual call to action is `aria-hidden`: it repeats what the title link does.
- The still has `alt`; the GIF is decorative, hidden under `prefers-reduced-motion`, and lazy.
- Hover and keyboard focus do the same: the image zooms 4%, the GIF fades in, the arrow nudges 8px (the `data-hover-group` contract, see `Figure`). Focus on the title link draws a 3px ink ring around the whole card, inside its edge.
- Caption text is ink on white (overlay) or tint (stacked); it never sits directly on the image.

## Do
- Choose an image whose subject stays readable above the caption in the lower left.
- Write the title as "Client — what you did".

## Don't
- Don't add a shadow, a tint over the image, or a new variant for one page. Switch parts off, or change `layout`.
- Don't put other links or buttons in the caption: the cover link would sit over them.

## Related
`Figure`, `ChamferCard`, `ArrowTag`, `StatTile`, `Stack`
