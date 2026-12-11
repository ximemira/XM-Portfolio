import type { ReactNode } from 'react';
import styles from './Text.module.css';

export type TextVariant = 'body' | 'lead' | 'small' | 'eyebrow';

export interface TextProps {
  /** body = reading text (18px, max 65ch). lead = italic intro line. small = captions. eyebrow = muted topic line. */
  variant?: TextVariant;
  /** Element to render. Use `span` inside other text. */
  as?: 'p' | 'span' | 'div';
  /** Set on French or Spanish passages. */
  lang?: string;
  children: ReactNode;
}

/** Running text. Flush-left, ragged-right, never centred or justified. */
export function Text({ variant = 'body', as: Tag = 'p', lang, children }: TextProps) {
  return (
    <Tag className={`${styles.root} ${styles[variant]}`} lang={lang}>
      {children}
    </Tag>
  );
}
