import { useId } from 'react';
import { Heading, type HeadingLevel } from '../../primitives/Heading';
import styles from './InsightList.module.css';

export interface Insight {
  /** The bold concept. */
  lead: string;
  /** One sentence lesson, first person. */
  text: string;
}

export interface InsightListProps {
  /** Name of the block, e.g. "Critical insights". */
  title: string;
  /** Semantic level of the title; choose it from the page outline. */
  headingLevel?: Extract<HeadingLevel, 2 | 3 | 4>;
  items: readonly Insight[];
}

/** "Bold concept ▶ one-sentence lesson" list for CRITICAL INSIGHTS and BUILD INSIGHTS. */
export function InsightList({ title, headingLevel = 3, items }: InsightListProps) {
  const id = useId();
  return (
    <section aria-labelledby={id} className={styles.root}>
      <div id={id}>
        <Heading level={headingLevel} size="label">
          {title}
        </Heading>
      </div>
      <ul className={styles.list} role="list">
        {items.map((item) => (
          <li key={item.lead} className={styles.item}>
            <strong>{item.lead}</strong>
            <span className={styles.arrow} aria-hidden="true" />
            <span className="visually-hidden">: </span>
            {item.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
