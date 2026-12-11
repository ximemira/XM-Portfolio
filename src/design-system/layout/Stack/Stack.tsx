import type { ReactNode } from 'react';
import styles from './Stack.module.css';

export interface StackProps {
  /** column stacks children top to bottom, row lays them out left to right. */
  direction?: 'column' | 'row';
  /** Space between children, in 8px steps: 1 = 8px, 2 = 16px, 3 = 24px, 4 = 32px, 6 = 48px. */
  gap?: 1 | 2 | 3 | 4 | 6;
  /** Alignment across the direction. `baseline` lines up text of different sizes (a big number beside its label). */
  align?: 'start' | 'center' | 'baseline' | 'end' | 'stretch';
  /** Let a row wrap onto more lines instead of overflowing. */
  wrap?: boolean;
  /** Use `ul`, `ol` and `li` when the children are list items. */
  as?: 'div' | 'ul' | 'ol' | 'li';
  children: ReactNode;
}

/** Puts children in a line with one token gap. The building block for composed components: use it instead of writing flex CSS. */
export function Stack({ direction = 'column', gap = 2, align = 'start', wrap = false, as: Tag = 'div', children }: StackProps) {
  const list = Tag === 'ul' || Tag === 'ol';
  return (
    <Tag
      className={`${styles.root} ${styles[direction]} ${styles[`gap-${gap}`]} ${styles[`align-${align}`]} ${wrap ? styles.wrap : ''}`}
      {...(list ? { role: 'list' as const } : {})}
    >
      {children}
    </Tag>
  );
}
