import { NavLink } from '../NavLink';
import styles from './NavBar.module.css';

export interface NavBarLink {
  label: string;
  href: string;
}

export interface NavBarProps {
  /** The name or logo link, at the left. */
  brand: NavBarLink;
  /** Three to five page links. */
  links: NavBarLink[];
  /** The href of the page the reader is on. The matching link gets aria-current="page". */
  currentHref?: string;
  /** Accessible name of the navigation landmark. */
  label?: string;
}

/** The site header: name at the left, page links at the right, on the page margins. Always visible, no menu to open. */
export function NavBar({ brand, links, currentHref, label = 'Main' }: NavBarProps) {
  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        <a className={styles.brand} href={brand.href}>
          {brand.label}
        </a>
        <nav aria-label={label}>
          <ul role="list" className={styles.list}>
            {links.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} current={link.href === currentHref}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
