import type { ReactNode } from 'react';
import styles from './Label.module.css';

export interface LabelProps {
  as?: 'span' | 'p' | 'div';
  children: ReactNode;
}

/** Bold caps data label: BACKGROUND, AIM, IMPACT, FINDINGS. Write the text normally; CSS capitalises it. */
export function Label({ as: Tag = 'span', children }: LabelProps) {
  return <Tag className={styles.root}>{children}</Tag>;
}
