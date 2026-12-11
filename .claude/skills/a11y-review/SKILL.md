---
name: a11y-review
description: Audit a component or page for accessibility against this repo's rules and report failing checks with fixes. Use for "check accessibility", "a11y review", before publishing.
user-invocable: true
---

1. Read `docs/rules/accessibility.md` and the `RULES.md` accessibility contract of each component involved.
2. Run `npm run lint` (jsx-a11y) and `npm test` (unit tests plus every story in a real browser with axe, including colour contrast). Report failures verbatim.
3. Manually check what automation cannot: keyboard-only walk-through (Tab order, Enter/Space, visible 3px ink focus on mint, yellow and white), colour contrast of every text/background pairing (4.5:1; 3:1 for 24px bold and up), meaning not carried by colour alone, heading order, landmarks, alt text, `lang` on French/Spanish, `prefers-reduced-motion`.
4. Report as a table: item, where, status (pass / fail / cannot verify), fix. Say plainly what you could not verify (for example contrast needs a browser).
5. Do not apply fixes without approval, unless they are the one-line kind the user asked for.
