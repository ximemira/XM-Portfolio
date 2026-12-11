import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../primitives/Heading';
import { Label } from '../primitives/Label';
import { Text } from '../primitives/Text';
import styles from './foundations.module.css';

const SCALE = [
  ['hero', '--font-size-hero', '56 to 128px / 800', 'Landing hero, once'],
  ['display', '--font-size-display', '40 to 72px / 800', 'Page and cover titles'],
  ['h2', '--font-size-h2', '34px / 800', 'Section headline, stated as the conclusion'],
  ['h3', '--font-size-h3', '26px / 700', 'Sub-headline'],
  ['lead', '--font-size-lead', '20px / 500 italic', 'Intro line under a heading'],
  ['body', '--font-size-body', '18px / 400', 'All paragraphs. Never below 16px, max 65ch'],
  ['small', '--font-size-small', '15px / 700', 'Eyebrows and captions only'],
  ['label', '--font-size-label', '12px / 800 caps', 'BACKGROUND, AIM, IMPACT'],
] as const;

function Typography() {
  return (
    <div className={styles.page}>
      <section className={styles.section} aria-labelledby="family">
        <h2 id="family">One family: Inter</h2>
        <p className={styles.note}>
          Hierarchy comes from weight and size, never colour. Flush-left, ragged-right; never centred or justified. Inter is
          self-hosted (no request to Google Fonts).
        </p>
      </section>

      <section className={styles.specimen} aria-labelledby="specimens">
        <h2 id="specimens">Specimens</h2>
        <Heading level={3} size="hero">Ximena Miranda</Heading>
        <Heading level={3} size="display">Design that earns its place</Heading>
        <Heading level={3} size="h2">Design choices aligned with available resources for best impact</Heading>
        <Heading level={3} size="h3">Findings from the expert test</Heading>
        <Text variant="lead">This method combines expert review with task-based testing.</Text>
        <Text>
          I built a triangular testing method and compared the redesigned flow against the benchmark with{' '}
          <strong>25 participants</strong>. <strong>85% completed</strong> the task unassisted.
        </Text>
        <Text variant="eyebrow">Case study 1: Feature prioritization</Text>
        <Text variant="small">Figure 2. Value by effort grid.</Text>
        <Label>Background</Label>
      </section>

      <section className={styles.section} aria-labelledby="scale">
        <h2 id="scale">Scale</h2>
        <table className={styles.table}>
          <caption className="visually-hidden">Type scale: role, token, size and weight, and use</caption>
          <thead>
            <tr>
              <th scope="col">Role</th>
              <th scope="col">Token</th>
              <th scope="col">Size / weight</th>
              <th scope="col">Use</th>
            </tr>
          </thead>
          <tbody>
            {SCALE.map(([role, token, spec, use]) => (
              <tr key={role}>
                <th scope="row">{role}</th>
                <td>{token}</td>
                <td>{spec}</td>
                <td>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Typography',
  component: Typography,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
} satisfies Meta<typeof Typography>;
export default meta;

export const Scale: StoryObj<typeof meta> = {};
