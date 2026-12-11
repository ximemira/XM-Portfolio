#!/usr/bin/env node
// Scaffolds a design-system component with the five required files and exports it from `@ds`.
//   npm run ds:new -- <layer> <Name>
//   npm run ds:new -- primitives Tag
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const LAYERS = ['primitives', 'patterns', 'layout', 'navigation', 'media', 'motion', 'security'];

const [layer, name] = process.argv.slice(2);

if (!LAYERS.includes(layer) || !/^[A-Z][A-Za-z0-9]*$/.test(name ?? '')) {
  console.error(`Usage: npm run ds:new -- <layer> <PascalCaseName>\nLayers: ${LAYERS.join(', ')}`);
  process.exit(1);
}

const dir = join('src', 'design-system', layer, name);
if (existsSync(dir)) {
  console.error(`${dir} already exists.`);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });

const files = {
  [`${name}.tsx`]: `import styles from './${name}.module.css';

export interface ${name}Props {
  children: React.ReactNode;
}

/** ${name}. See RULES.md for when to use it. No className/style: variation is by typed props. */
export function ${name}({ children }: ${name}Props) {
  return <div className={styles.root}>{children}</div>;
}
`,
  [`${name}.module.css`]: `.root {
  color: var(--color-text);
}
`,
  [`${name}.stories.tsx`]: `import type { Meta, StoryObj } from '@storybook/react-vite';
import { ${name} } from './${name}';

const meta = { title: '${layer}/${name}', component: ${name} } satisfies Meta<typeof ${name}>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: '${name}' } };
// Add one story per variant and state. Add the surfaces it is meant for, for example:
// export const OnMint: Story = { globals: { backgrounds: { value: 'mint' } } };
// Interactive? Add a play() story using storybook/test (userEvent, within, expect, fn).
`,
  [`${name}.test.tsx`]: `import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ${name} } from './${name}';

describe('${name}', () => {
  it('renders its children', () => {
    render(<${name}>Hello</${name}>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });

});
`,
  'RULES.md': `---
name: ${name}
layer: ${layer}
status: beta
element: <div>
tokens: [--color-text]
a11y: [describe the accessibility contract here]
---

# ${name}

## Use when
-

## Don't use when
-

## Variants and props
| Prop | Type | Default | Notes |
|---|---|---|---|
| children | ReactNode | required | |

## Accessibility contract
-

## Do
-

## Don't
-

## Related
-
`,
  'index.ts': `export { ${name} } from './${name}';\nexport type { ${name}Props } from './${name}';\n`,
};

for (const [file, body] of Object.entries(files)) writeFileSync(join(dir, file), body);

const indexPath = join('src', 'design-system', 'index.ts');
const line = `export * from './${layer}/${name}';\n`;
const current = existsSync(indexPath) ? readFileSync(indexPath, 'utf8') : '';
if (!current.includes(line)) writeFileSync(indexPath, current + line);

console.log(`Created ${dir}/ (6 files) and exported it from @ds.\nNext: fill in RULES.md, then run \`npm run ds:index\`.`);
