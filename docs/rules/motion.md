# Motion

How things move on the portfolio. Part of the rules in `style.md`; durations are tokens in `src/styles/tokens/motion.css`.

- Wave field (signature): web hero/contact only. **It is a background layer: a mint field anchored to the right edge (see `grid.md` §3a) with the type in front. The wave fades toward the type (`.field-fade`) so text stays legible; it never replaces the ink text colour.** Lines are `--dark-accent` (or ink) on mint, ~1-2px, dense (≈10px pitch), low amplitude (≈0.18 of panel height), tight cursor pull (≈150px). One wave panel per screen. Honors `prefers-reduced-motion` (static frame) and pauses off-screen. No bounce, no auto-playing carousels.
- **Parallax (landing page only, web signature like the wave field):** horizontal, on background and decorative layers only (project artwork, wave fields, hatch/diamond blocks), **never on text**. Depth ≤ 0.15; each layer is oversized so its offset can never exceed its overscan (no revealed edges). The animation loop runs only while the page is moving. Fully off under `prefers-reduced-motion` (no parallax, no scroll smoothing, instant jumps). Not used on case-study pages.
- Hover: underline thickens, button inverts; 150ms. Focus: 3px ink ring + 2px offset (visible on mint and white).
- Information never depends on hover: titles, problems and numbers are visible at rest; hover/focus may only add emphasis (zoom, arrow nudge, tint).
