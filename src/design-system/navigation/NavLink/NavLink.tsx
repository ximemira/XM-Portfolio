import type { ReactNode } from 'react';
import styles from './NavLink.module.css';

export interface NavLinkProps {
  href: string;
  /** True for the link that points at the page the user is on. Sets aria-current and a thick underline. */
  current?: boolean;
  children: ReactNode;
}

/** A link in site navigation. Underline appears on hover and focus; the current page keeps a thick one. */
export function NavLink({ href, current = false, children }: NavLinkProps) {
  return (
    <a className={`${styles.root} ${current ? styles.current : ''}`} href={href} {...(current ? { 'aria-current': 'page' as const } : {})}>
      {children}
    </a>
  );
}
