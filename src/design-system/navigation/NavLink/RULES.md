---
name: NavLink
layer: navigation
status: stable
element: <a>
tokens: [--size-target-min, --space-1, --color-text, --font-size-body, --weight-semibold, --border-strong, --focus-ring-width, --duration-fast, --ease-standard]
a11y: [aria-current on the current page, 44px target, current shown by thickness not colour, visible focus]
---

# NavLink

A link inside site navigation (the nav bar, the footer columns).

## Use when
- Links that move between pages or sections of the site.

## Don't use when
- Inline links in running text (use `Link`) or calls to action (use `Button`).

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `href` | string | required | |
| `current` | boolean | false | Sets `aria-current="page"` and a 3px underline. |
| `children` | ReactNode | required | |

## Accessibility contract
- Minimum 44px tall.
- Hover and focus show a 2px underline; the current page keeps a 3px underline all the time. Colour never carries the state.
- Information never depends on hover: the link text is always visible.
- Honours reduced motion through the duration tokens.

## Do
- Put links in a `<nav>` with an accessible name; mark exactly one as current.

## Don't
- No sliding mint underline (mint on white fails 3:1); no colour change as the only state.

## Related
`Link`, `Button`, `Stepper` (planned)
