# Accessibility

The web version must be more accessible than the slide deck it came from. These rules are enforced, not advisory. `eslint-plugin-jsx-a11y` runs in lint, and every Storybook story runs axe in a real Chromium (`a11y: { test: 'error' }`), so violations, including colour contrast on white, mint and yellow, fail `npm run check` and CI. Automation catches roughly half of WCAG issues; the keyboard and screen-reader checks below stay manual.

## Overrides (web is not a slide)
- Text contrast ≥ 4.5:1 (≥ 3:1 for ≥ 24px bold). Ink on mint/yellow/white passes; white on mint/yellow does not.
- Min 16px body, 44px targets, semantic headings in order, `<table>` for tabular data (matrix, scoring, summary), landmarks, skip link.
- Stepper: `aria-current="step"`, arrow-key navigation, visible focus.
- Don't communicate by color alone (▲▼ + words).
- Lang attribute per block for French/Spanish titles (e.g. *Entre parcelles et portraits*).

## Checklist for every component and page
- [ ] Uses the semantic element (`button` for actions, `a` for navigation, `table` for tabular data).
- [ ] Keyboard: reachable with Tab, operable with Enter/Space, visible focus on mint, yellow and white.
- [ ] Target size is at least 44px (`--size-target-min`).
- [ ] Text contrast is at least 4.5:1 (3:1 for text of 24px bold and above); ink on mint, yellow and white.
- [ ] Meaning is never carried by colour alone (pair with a shape or words).
- [ ] Images have alt text; decorative layers (waves, hatching, outlined display copies) are `aria-hidden`.
- [ ] Heading levels are in order; one `h1` per page; landmarks (`header`, `nav`, `main`, `footer`); skip link first.
- [ ] `lang` is set on French and Spanish fragments.
- [ ] `prefers-reduced-motion` turns off wave, parallax and smooth scroll.
