import { Heading } from '../../primitives/Heading';
import type { HeadingLevel } from '../../primitives/Heading';
import styles from './EyebrowHeadline.module.css';

export interface EyebrowHeadlineProps {
  /** "Case study 1/3". Generated for this project, never copied from another one. */
  caseLabel?: string;
  /** What the project is about, in a few words. */
  topic: string;
  /** The headline states the conclusion, not the topic. */
  headline: string;
  /** Semantic level. 1 for the page opener (shown large), 2 inside a page. */
  level?: Extract<HeadingLevel, 1 | 2>;
  /** Set for a French or Spanish headline, e.g. "fr". */
  lang?: string;
}

/** An eyebrow ("Case study 1/3 – Topic") above a headline that states the conclusion. */
export function EyebrowHeadline({ caseLabel, topic, headline, level = 2, lang }: EyebrowHeadlineProps) {
  return (
    <header className={styles.root}>
      <p className={styles.eyebrow}>
        {caseLabel ? <span className={styles.label}>{caseLabel} – </span> : null}
        <span>{topic}</span>
      </p>
      <div className={styles.headline}>
        <Heading level={level} lang={lang}>
          {headline}
        </Heading>
      </div>
    </header>
  );
}
