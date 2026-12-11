import type { ReactNode } from 'react';
import styles from './ChamferCard.module.css';

export interface ChamferCardProps {
  /** Fill. `white` is for use on mint or tint grounds; on a white page it has no visible edge. */
  tone?: 'tint' | 'mint' | 'white' | 'yellow';
  /** Size of the 45 degree corner cut. */
  cut?: 'sm' | 'md' | 'lg';
  /** Inner space. Keep at least `md` when children are focusable so their focus ring is not clipped. */
  padding?: 'sm' | 'md' | 'lg';
  /** Colour feedback while the pointer is over the card. Decorative only: the card is not interactive, so nothing may depend on it. */
  hover?: 'none' | 'yellow';
  /** `li` when the card is an item of a list you render yourself. */
  as?: 'div' | 'article' | 'li';
  children: ReactNode;
}

/** Box with 45 degree cut corners. Replaces rounded cards. No shadow, no border. */
export function ChamferCard({ tone = 'tint', cut = 'md', padding = 'md', hover = 'none', as: Tag = 'div', children }: ChamferCardProps) {
  return <Tag className={`${styles.root} ${styles[tone]} ${styles[`cut-${cut}`]} ${styles[`pad-${padding}`]} ${styles[`hover-${hover}`]}`}>{children}</Tag>;
}
