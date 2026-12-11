import type { ReactNode } from 'react';
import styles from './RailSection.module.css';

export type RailName = 'Overview' | 'Exploration' | 'Definition' | 'Brand identity' | 'Testing' | 'Impact';

export interface RailSectionProps {
  /** The case-study section this rail names. Same words as the Stepper steps. */
  name: RailName;
  /** Optional outlined sub-label under the name. Decorative: put no information in it. */
  sub?: string;
  /** yellow = structure (default). mint on showcase and brand-identity sections. */
  tone?: 'yellow' | 'mint';
  /** Ground colour behind the content. Alternate white and mint; never two mints in a row without a rail. */
  ground?: 'white' | 'mint';
  /** Anchor id, so a Stepper step can link to the section. */
  id?: string;
  children: ReactNode;
}

/** A section with the deck's vertical rail on the left. Under 720px the rail becomes a bar on top. */
export function RailSection({ name, sub, tone = 'yellow', ground = 'white', id, children }: RailSectionProps) {
  return (
    <section id={id} aria-label={name} className={`${styles.root} ${styles[`ground-${ground}`]}`}>
      <div aria-hidden="true" className={`${styles.rail} ${styles[`tone-${tone}`]}`}>
        <div className={styles.label}>
          <span className={styles.name}>{name}</span>
          {sub ? <span className={styles.sub}>{sub}</span> : null}
        </div>
      </div>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
