import { Container } from '../../layout/Container';
import { Grid, GridItem } from '../../layout/Grid';
import { Heading } from '../../primitives/Heading';
import { Text } from '../../primitives/Text';
import { NavLink } from '../NavLink';
import styles from './Footer.module.css';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  /** Short column title: "Work", "Elsewhere". */
  title: string;
  links: FooterLink[];
}

export interface FooterProps {
  /** Name at the left. */
  name: string;
  /** One line under the name: role and place. */
  tagline?: string;
  /** One to three link columns. */
  columns: FooterColumn[];
  /** Small print: copyright, accessibility note. */
  note?: string;
  /** mint = flat mint (default). white = white with a hairline above. */
  tone?: 'mint' | 'white';
}

/** The site footer. Repeats the 12-column grid; links sit in columns, never centred. */
export function Footer({ name, tagline, columns, note, tone = 'mint' }: FooterProps) {
  return (
    <footer className={`${styles.root} ${styles[tone]}`}>
      <Container>
        <Grid>
          <GridItem span={6}>
            <p className={styles.name}>{name}</p>
            {tagline ? <Text>{tagline}</Text> : null}
          </GridItem>
          {columns.map((column) => (
            <GridItem key={column.title} span={2}>
              <nav aria-label={column.title}>
                <Heading level={2} size="label">
                  {column.title}
                </Heading>
                <ul role="list" className={styles.list}>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <NavLink href={link.href}>{link.label}</NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </GridItem>
          ))}
          {note ? (
            <GridItem span={12}>
              <p className={styles.note}>{note}</p>
            </GridItem>
          ) : null}
        </Grid>
      </Container>
    </footer>
  );
}
