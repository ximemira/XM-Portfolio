import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import react from 'eslint-plugin-react';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import astro from 'eslint-plugin-astro';

export default tseslint.config(
  {
    ignores: ['dist/', '.astro/', 'node_modules/', 'storybook-static/', '_private/', '_archive/'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  ...astro.configs['jsx-a11y-recommended'],
  {
    files: ['**/*.{ts,tsx}'],
    plugins: { react, 'jsx-a11y': jsxA11y },
    settings: { react: { version: 'detect' } },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...jsxA11y.flatConfigs.recommended.rules,
      'react/prop-types': 'off', // TypeScript types are the contract
      // role="list" on <ul>/<ol> is intentional: Safari + VoiceOver drop list semantics when list-style is none.
      'jsx-a11y/no-redundant-roles': ['error', { ul: ['list'], ol: ['list'] }],
    },
  },
  {
    // The component library: no inline styles. Variation is by typed props and CSS Modules.
    files: ['src/design-system/**/*.tsx'],
    ignores: ['**/*.stories.tsx', '**/*.test.tsx'],
    rules: {
      'react/forbid-dom-props': [
        'error',
        { forbid: [{ propName: 'style', message: 'No inline styles. Use a CSS Module and tokens, or a typed prop.' }] },
      ],
    },
  },
  {
    // Pages, layouts and content may only use the library through its public entry `@ds`.
    files: ['src/pages/**/*', 'src/layouts/**/*', 'src/content/**/*'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@ds/*', '**/design-system/*', '**/design-system/**'],
              message: "Import components from '@ds' only (the public entry).",
            },
          ],
        },
      ],
    },
  },
  {
    files: ['scripts/**/*.mjs', '*.config.{js,mjs,ts}'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly', Buffer: 'readonly', URL: 'readonly' } },
  },
);
