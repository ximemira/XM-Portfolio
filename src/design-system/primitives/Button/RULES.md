---
name: Button
layer: primitives
status: stable
element: <button>, or <a> when `href` is given
tokens: [--size-target-min, --space-1, --space-4, --border-strong, --radius-sm, --color-surface-inverse, --color-text-inverse, --color-surface-mint, --color-surface-page, --color-text, --font-size-small, --weight-bold, --duration-fast, --ease-standard]
a11y: [44px minimum target, visible 3px ink focus ring on mint and white, real button or link element, external links announced]
---

# Button

The one call-to-action control. Use it for the few actions that matter on a screen: *View my work*, *Let's talk*, *Unlock*.

## Use when
- The user performs an action (submit, unlock, toggle a view): renders a `<button>`.
- The user goes somewhere and you want it to read as a call to action: pass `href`, which renders an `<a>`.

## Don't use when
- For inline navigation inside text: use a normal link (ink, underlined).
- For navigation menus: use `NavLink`.
- Two primary buttons side by side. One primary per screen; the second is `secondary`.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `primary` \| `accent` \| `secondary` | `primary` | primary = ink fill. accent = mint fill (use on white). secondary = ink outline (the only variant for use on mint or yellow grounds). |
| `href` | string | none | Renders an `<a>`. When set, `type`, `disabled`, `onClick` are not accepted (enforced by the types). |
| `external` | boolean | false | With `href`: new tab, `rel="noopener noreferrer"`, and a visually hidden ", opens in a new tab" (so the accessible name reads "LinkedIn, opens in a new tab"). |
| `type` | `button` \| `submit` \| `reset` | `button` | Prevents accidental form submits. |
| `disabled` | boolean | false | Buttons only. Links cannot be disabled; do not render one. |
| `onClick` | handler | none | Buttons only. |
| `children` | ReactNode | required | Verb first, 1 to 4 words. |

No `className` or `style` prop exists. Need another look? Add a documented variant here, in the CSS Module and in the stories; do not override from a page.

## Accessibility contract
- Minimum height 44px (`--size-target-min`).
- Focus ring is the global 3px ink ring with a 2px offset; it is visible on white, mint and yellow. Do not remove or restyle it.
- Contrast: ink on mint, white on ink, ink on white. Never white or mint text on mint.
- A control that navigates is a link (`href`), a control that acts is a button.
- Hover is feedback only; nothing is revealed by hover.

## Do
- One primary action per screen.
- Use `secondary` on mint and yellow grounds.
- Keep labels as verbs: "Download case study", not "Click here".

## Don't
- No icon-only buttons without an accessible name (build `IconButton` instead).
- No shadows, gradients or rounded pills.
- Don't use disabled as the only explanation of why an action is unavailable; say why in text.

## Related
`NavLink` (navigation), `ArrowTag` (non-interactive tags)
