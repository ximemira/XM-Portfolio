---
name: Stepper
layer: navigation
status: beta
element: <nav> with <ol> of <a>
tokens: [--color-surface-structure, --color-surface-tint, --color-border-subtle, --border-hairline, --focus-ring-width, --size-target-min, --font-size-small, --font-size-label, --duration-fast]
a11y: [nav landmark with a name, aria-current="step", arrow keys Home End move focus, 44px targets, current step shown by fill and thick underline, ink on yellow]
---

# Stepper

Numbered case-study navigation that mirrors the rail names. It replaces the deck's page counter.

## Use when
- At the top of a case-study page, with one step per `RailSection`.

## Don't use when
- Site navigation: use `NavBar`.
- Steps that must be done in order (a form wizard). This is a table of contents, not a process.

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `steps` | `{ label, href }[]` | required | `href` is the section's anchor (`#exploration`). Same words as the rail names. |
| `activeIndex` | number | 0 | The section the reader is in. The page sets it; the Stepper does not scroll-spy by itself. |
| `label` | string | "Case study sections" | Accessible name of the landmark. |
| `sticky` | boolean | false | Pins it to the top while scrolling. |

## Accessibility contract
- A `nav` landmark with an ordered list of real links, so it works with no JavaScript.
- The active step has `aria-current="step"`. It is also filled yellow and has a thick underline: colour is never the only cue.
- Every step is a tab stop. Arrow keys, Home and End also move focus between steps (Up and Down work as Left and Right).
- Each target is at least 44px tall. The focus ring is drawn inside the step so the scroll area cannot clip it.
- Under 720px the list scrolls sideways; steps keep their size.

## Do
- Give each `RailSection` an `id` that matches a step's `href`.

## Don't
- Don't use dark fills for the active step; dark accent is a line colour, not a ground.
- Don't add a step that has no section.

## Related
`RailSection`, `NavLink`, `NavBar`
