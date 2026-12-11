---
name: SkipLink
layer: navigation
status: stable
element: <a>
tokens: [--space-1, --space-2, --color-surface-structure, --color-text, --weight-bold]
a11y: [first focusable element on the page, visible on keyboard focus, targets the main landmark]
---

# SkipLink

Lets keyboard and screen-reader users jump past the navigation to the page content.

## Use when
- Once per page, as the very first element inside `<body>`. `BaseLayout` already renders it; do not add another.

## Don't use when
- Never inside components or sections. It is a page-level control.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `targetId` | string | `main` | id of the element to jump to; that element must exist on the page |
| `children` | string | Skip to main content | Label; keep it a plain sentence |

## Accessibility contract
- Hidden off-screen at rest, shown on `:focus` (not `display: none`, which would remove it from tab order).
- Yellow fill with ink text on focus; the global 3px ink focus ring still applies.
- The target needs `id` and should be the `<main>` landmark.

## Do
- Keep it the first tab stop.

## Don't
- Don't hide it with `display: none` or `visibility: hidden`.

## Related
`NavBar`
