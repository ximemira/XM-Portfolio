import type { ReactNode } from 'react';
import styles from './ArrowTag.module.css';

export interface ArrowTagProps {
  /** yellow = structure (default). mint = on white pages where yellow already carries structure. */
  tone?: 'yellow' | 'mint';
  children: ReactNode;
}

/** Arrow-tail tag pointing right: tools, team size, credentials, "Case study 1/3", swimlane row labels. */
export function ArrowTag({ tone = 'yellow', children }: ArrowTagProps) {
  return <span className={`${styles.root} ${styles[tone]}`}>{children}</span>;
}
