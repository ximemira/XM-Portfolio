import type { ReactNode } from 'react';
import styles from './Heading.module.css';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = 'hero' | 'display' | 'h2' | 'h3' | 'label';

export interface HeadingProps {
  /** Semantic level (document outline). Pick it from the page structure, not from how big it should look. */
  level: HeadingLevel;
  /** Visual size, independent of `level`. Defaults from the level: 1 = display, 2 = h2, 3 to 6 = h3. `label` is the small bold caps style, for headings that name a block (CRITICAL INSIGHTS). */
  size?: HeadingSize;
  /** Set for French or Spanish titles, e.g. "fr". */
  lang?: string;
  children: ReactNode;
}

const DEFAULT_SIZE: Record<HeadingLevel, HeadingSize> = { 1: 'display', 2: 'h2', 3: 'h3', 4: 'h3', 5: 'h3', 6: 'h3' };

/** A heading whose semantic level and visual size are chosen separately. */
export function Heading({ level, size = DEFAULT_SIZE[level], lang, children }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag className={`${styles.root} ${styles[size]}`} lang={lang}>
      {children}
    </Tag>
  );
}
