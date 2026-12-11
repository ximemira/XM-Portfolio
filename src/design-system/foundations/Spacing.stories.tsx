import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import styles from './foundations.module.css';

const STEPS = [
  ['--space-1', '8px'],
  ['--space-2', '16px'],
  ['--space-3', '24px'],
  ['--space-4', '32px'],
  ['--space-6', '48px'],
  ['--space-8', '64px'],
  ['--space-12', '96px'],
] as const;

const barStyle = (token: string) => ({ width: `var(${token})` }) as CSSProperties;

function SpacingAndGrid() {
  return (
    <div className={styles.page}>
      <section className={styles.section} aria-labelledby="spacing">
        <h2 id="spacing">Spacing: multiples of 8</h2>
        <p className={styles.note}>
          Every gap, padding and margin uses these tokens. 64 to 96px between sections, 24 to 32px between blocks.
          Off-scale values fail lint.
        </p>
        <table className={styles.table}>
          <caption className="visually-hidden">Spacing tokens and their sizes</caption>
          <thead>
            <tr>
              <th scope="col">Token</th>
              <th scope="col">Size</th>
              <th scope="col">Sample</th>
            </tr>
          </thead>
          <tbody>
            {STEPS.map(([token, px]) => (
              <tr key={token}>
                <th scope="row">{token}</th>
                <td>{px}</td>
                <td>
                  <div className={styles.bar} style={barStyle(token)} aria-hidden="true" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className={styles.section} aria-labelledby="grid">
        <h2 id="grid">Grid: 12 columns, one margin, one gutter</h2>
        <p className={styles.note}>
          Every edge lands on a column line. 12 columns on wide screens, 4 under 720px; 24px gutter (16px on small
          screens); page margin <code>--grid-margin</code>; content max <code>--grid-max</code> (1200px). Splits are
          unequal: 7/5 or 8/4, never mirrored 6/6.
        </p>
        <div className={styles.columns} aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className={styles.column} />
          ))}
        </div>
      </section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Spacing and grid',
  component: SpacingAndGrid,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
} satisfies Meta<typeof SpacingAndGrid>;
export default meta;

export const Scale: StoryObj<typeof meta> = {};
