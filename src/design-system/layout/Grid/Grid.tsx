import type { ReactNode } from 'react';
import styles from './Grid.module.css';

export type GridSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export interface GridProps {
  /** Cross-axis alignment of the items. Default start: Swiss grids hang from the top edge. */
  align?: 'start' | 'center' | 'end';
  children: ReactNode;
}

/** The 12-column grid (4 columns under 720px). Place children with GridItem. */
export function Grid({ align = 'start', children }: GridProps) {
  return <div className={`${styles.root} ${styles[align]}`}>{children}</div>;
}

export interface GridItemProps {
  /** How many of the 12 columns to cover. Use unequal splits (7/5, 8/4), not mirrored 6/6. Under 720px every item is full width. */
  span: GridSpan;
  /** Column to start on. Omit to follow the previous item. Use it to leave an empty column. */
  start?: GridSpan;
  children: ReactNode;
}

/** A block that covers `span` columns of a Grid. */
export function GridItem({ span, start, children }: GridItemProps) {
  const startClass = start ? styles[`start${start}`] : '';
  return <div className={`${styles.item} ${styles[`span${span}`]} ${startClass}`}>{children}</div>;
}
