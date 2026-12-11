import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { contrastRatio, resolveColor, toHex } from './contrast';
import styles from './foundations.module.css';

const PALETTE = [
  ['--mint', 'Dominant ground: bands, covers, impact blocks'],
  ['--mint-tint', 'Cards and alternating columns on mint'],
  ['--mint-bar', 'Swimlane bars, second mint fill'],
  ['--yellow', 'Structure: rail, arrow-tags, key/value rows'],
  ['--crimson', 'Negatives only: cons, start/end nodes, errors'],
  ['--dark-accent', 'Line and hatch colour on mint. Never a ground'],
  ['--ink', 'All text on mint, yellow and white'],
  ['--white', 'Reading surface'],
  ['--green-700', 'Pro markers: mint darkened for shapes on white'],
  ['--gray-500', 'Muted text, white surfaces only'],
  ['--gray-200', '1px rules on white'],
] as const;

/** [foreground token, background token, what it is, required ratio, should pass]. */
const PAIRINGS = [
  ['--ink', '--white', 'Body text on white', 4.5, true],
  ['--ink', '--mint', 'Text on mint', 4.5, true],
  ['--ink', '--yellow', 'Text on yellow', 4.5, true],
  ['--ink', '--mint-tint', 'Text on mint tint', 4.5, true],
  ['--white', '--ink', 'Text on an ink fill (primary button)', 4.5, true],
  ['--gray-500', '--white', 'Muted text on white', 4.5, true],
  ['--color-text-negative', '--white', 'Negative text on white', 4.5, true],
  ['--green-700', '--white', 'Pro marker shape on white (graphic)', 3, true],
  ['--crimson', '--white', 'Con marker shape on white (graphic)', 3, true],
  ['--white', '--mint', 'White text on mint', 4.5, false],
  ['--white', '--yellow', 'White text on yellow', 4.5, false],
  ['--mint', '--white', 'Mint text or lines on white', 4.5, false],
  ['--yellow', '--white', 'Yellow text or thin lines on white', 4.5, false],
] as const;

const swatchStyle = (token: string) => ({ '--swatch': `var(${token})` }) as CSSProperties;
const pairStyle = (fg: string, bg: string) => ({ '--pair-fg': `var(${fg})`, '--pair-bg': `var(${bg})` }) as CSSProperties;

function Colors() {
  const [hex, setHex] = useState<Record<string, string>>({});
  const [ratios, setRatios] = useState<number[]>([]);

  useEffect(() => {
    setHex(Object.fromEntries(PALETTE.map(([token]) => [token, toHex(resolveColor(`var(${token})`))])));
    setRatios(PAIRINGS.map(([fg, bg]) => contrastRatio(resolveColor(`var(${fg})`), resolveColor(`var(${bg})`))));
  }, []);

  return (
    <div className={styles.page}>
      <section className={styles.section} aria-labelledby="palette">
        <h2 id="palette">Palette</h2>
        <p className={styles.note}>
          Mint is the ground, yellow is structure, crimson is only for negatives. Components use the semantic
          <code> --color-*</code> tokens; the palette below is what they point to. Raw hex exists only in{' '}
          <code>src/styles/tokens/color.css</code>.
        </p>
        <ul className={styles.swatches}>
          {PALETTE.map(([token, use]) => (
            <li key={token} className={styles.swatch}>
              <div className={styles.chip} style={swatchStyle(token)} aria-hidden="true" />
              <span className={styles.token}>{token}</span>
              <span>{hex[token] ?? ''}</span>
              <span>{use}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="contrast">
        <h2 id="contrast">Contrast pairings</h2>
        <p className={styles.note}>
          Ratios are computed live from the real tokens. Text needs 4.5:1 (3:1 for 24px bold and larger text, and for
          graphics such as markers). The rows marked <strong>Not allowed</strong> are the deck habits the web must not carry over.
        </p>
        <table className={styles.table}>
          <caption className="visually-hidden">Colour pairings and their WCAG contrast ratios</caption>
          <thead>
            <tr>
              <th scope="col">Sample</th>
              <th scope="col">Pairing</th>
              <th scope="col">Used for</th>
              <th scope="col">Ratio</th>
              <th scope="col">Verdict</th>
            </tr>
          </thead>
          <tbody>
            {PAIRINGS.map(([fg, bg, what, needed, allowed], index) => {
              const ratio = ratios[index];
              const passes = ratio !== undefined && ratio >= needed;
              return (
                <tr key={`${fg}-${bg}-${what}`}>
                  <td>
                    <span className={styles.pairing} style={pairStyle(fg, bg)} aria-hidden="true">
                      <span />
                    </span>
                  </td>
                  <td>
                    {fg} on {bg}
                  </td>
                  <td>{what}</td>
                  <td>{ratio === undefined ? '' : `${ratio.toFixed(2)}:1`}</td>
                  <td className={styles.verdict}>
                    {ratio === undefined ? '' : allowed ? (passes ? `Passes (needs ${needed}:1)` : 'Fails: fix the token') : passes ? 'Unexpectedly passes' : 'Not allowed (fails)'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Colors',
  component: Colors,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
} satisfies Meta<typeof Colors>;
export default meta;

export const Palette: StoryObj<typeof meta> = {};
