import { Heading } from '../../primitives/Heading';
import styles from './TakeawayBand.module.css';

export interface TakeawayItem {
  /** The bold lead: the lesson in a few words. */
  lead: string;
  /** One sentence that backs it. */
  text: string;
}

export interface TakeawayBandProps {
  title?: string;
  /** Three or four takeaways. */
  items: TakeawayItem[];
  /** Semantic level of the title. */
  level?: 2 | 3;
}

/** The closing "Key takeaways" band: 3 or 4 columns, a bold lead and one sentence each. Ink on mint. */
export function TakeawayBand({ title = 'Key takeaways', items, level = 2 }: TakeawayBandProps) {
  return (
    <section aria-label={title} className={styles.root}>
      <Heading level={level} size="h2">
        {title}
      </Heading>
      <ul role="list" className={styles.list}>
        {items.map((item) => (
          <li key={item.lead} className={styles.item}>
            <p className={styles.lead}>{item.lead}</p>
            <p className={styles.text}>{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
