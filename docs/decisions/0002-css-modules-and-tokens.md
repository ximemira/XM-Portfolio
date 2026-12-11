# 0002. CSS Modules over inline styles, driven by CSS custom-property tokens

**Status:** accepted

**Context.** The first components used inline styles with hard-coded px and hex (for example `Button` set `fontSize: 15`). That bypassed the token system and made every component a snowflake.

**Decision.** Styles live in `Component.module.css` and reference only tokens from `src/styles/tokens/`. Tokens are CSS custom properties (no build-time token pipeline). Stylelint bans raw colours, off-scale spacing, shadows and gradients; `scripts/check-tokens.mjs` flags undefined tokens. ESLint bans the `style` prop inside the library.

**Consequences.** Change a token once and every component follows. States (hover, focus, disabled) are real CSS. Cost: a runtime value (such as a canvas size) must be passed through a documented CSS variable, not an inline style.
