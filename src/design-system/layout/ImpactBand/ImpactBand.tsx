import { Heading } from '../../primitives/Heading';
import styles from './ImpactBand.module.css';

export interface ImpactBandProps {
  /** Band title. */
  title?: string;
  /** Four or five short phrases, each with a number where there is one. */
  items: string[];
  /** Semantic level of the title. 3 inside the Overview section (default), 2 when the band stands alone. */
  level?: 2 | 3;
}

/** Full-bleed mint "My impact" band: diamond nodes on a white line, one short phrase each. */
export function ImpactBand({ title = 'My impact', items, level = 3 }: ImpactBandProps) {
  return (
    <section aria-label={title} className={styles.root}>
      <Heading level={level} size="h3">
        {title}
      </Heading>
      <ol role="list" className={styles.list}>
        {items.map((item) => (
          <li key={item} className={styles.item}>
            {item}
          </li>
        ))}
      </ol>
    </section>
  );
}
