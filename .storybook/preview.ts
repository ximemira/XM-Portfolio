import type { Preview } from '@storybook/react-vite';
import '../src/styles/index.css';

const preview: Preview = {
  // Every component gets a generated Docs page (props table from the TypeScript types and JSDoc).
  tags: ['autodocs'],
  parameters: {
    // Accessibility violations FAIL the story in the browser test run (including colour contrast).
    // An exception must be explicit and explained on the story: `a11y: { test: 'todo' }`.
    a11y: { test: 'error' },
    layout: 'centered',
    backgrounds: {
      options: {
        white: { name: 'White page', value: 'var(--white)' },
        mint: { name: 'Mint ground', value: 'var(--mint)' },
        yellow: { name: 'Yellow structure', value: 'var(--yellow)' },
      },
    },
    options: {
      storySort: { order: ['Foundations', 'Primitives', 'Patterns', 'Layout', 'Navigation', 'Media', 'Motion', 'Security'] },
    },
  },
  initialGlobals: { backgrounds: { value: 'white' } },
};

export default preview;
