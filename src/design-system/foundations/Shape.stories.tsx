import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowTag } from '../primitives/ArrowTag';
import { ChamferCard } from '../primitives/ChamferCard';
import styles from './foundations.module.css';

function Shape() {
  return (
    <div className={styles.page}>
      <section className={styles.section} aria-labelledby="chamfer">
        <h2 id="chamfer">Chamfer, not radius</h2>
        <p className={styles.note}>
          45 degree cut corners (8, 12 or 20px) on cards, chips and nodes. Buttons and tags may keep the 2px radius. No
          pills, no shadows, no gradients.
        </p>
        <div className={styles.row}>
          <ChamferCard cut="sm" padding="sm">Small cut, 8px</ChamferCard>
          <ChamferCard cut="md">Medium cut, 12px</ChamferCard>
          <ChamferCard cut="lg" padding="lg" tone="mint">Large cut, 20px</ChamferCard>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="markers">
        <h2 id="markers">Markers</h2>
        <p className={styles.note}>
          Arrow-tag for tools and case-study index, diamond for list bullets and timeline nodes, up and down triangles for
          pro and con. Always paired with words; never colour alone.
        </p>
        <div className={styles.row}>
          <ArrowTag>Figma</ArrowTag>
          <ArrowTag tone="mint">Case study 1/3</ArrowTag>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="hatch">
        <h2 id="hatch">Hatching replaces shadows</h2>
        <p className={styles.note}>
          Decorative, non-text areas only: never under real text, in buttons or inputs, or as a full section background.
          One decorative hatch block per illustration.
        </p>
        <div className={styles.row} aria-hidden="true">
          <div className={`${styles.hatchBox} hatch`} />
          <div className={`${styles.hatchBox} hatch-dense`} />
          <div className={`${styles.hatchBox} hatch-text`} />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="focus">
        <h2 id="focus">Focus: one ring everywhere</h2>
        <p className={styles.note}>
          3px ink ring with a 2px offset, visible on white, mint and yellow. Press Tab to see it on the control below.
        </p>
        <div className={styles.row}>
          <button type="button" className={styles.focusDemo}>
            Tab to me
          </button>
        </div>
      </section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Shape and focus',
  component: Shape,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
} satisfies Meta<typeof Shape>;
export default meta;

export const Shapes: StoryObj<typeof meta> = {};
