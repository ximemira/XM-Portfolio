import type { ReactNode } from 'react';
import styles from './Link.module.css';

export interface LinkProps {
  href: string;
  /** Opens in a new tab and announces it to screen readers. */
  external?: boolean;
  children: ReactNode;
}

/** An inline text link: ink, underlined, thicker underline on hover. For calls to action use Button. */
export function Link({ href, external = false, children }: LinkProps) {
  return (
    <a
      className={styles.root}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {external ? <span className="visually-hidden">, opens in a new tab</span> : null}
    </a>
  );
}
