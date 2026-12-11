import type { ReactNode } from 'react';
import styles from './Container.module.css';

export interface ContainerProps {
  /** page = full width between the page margins (landing screens, bands, nav). content = also capped at --grid-max and centred (case-study pages). Text stays flush-left either way. */
  size?: 'page' | 'content';
  children: ReactNode;
}

/** Sets the page margin so every edge lands on the same column line. Holds a Grid, or sits around plain content. */
export function Container({ size = 'page', children }: ContainerProps) {
  return <div className={`${styles.root} ${styles[size]}`}>{children}</div>;
}
