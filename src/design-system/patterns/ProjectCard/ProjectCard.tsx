import { Stack } from '../../layout/Stack';
import { Figure } from '../../media/Figure';
import { ArrowTag } from '../../primitives/ArrowTag';
import { ChamferCard } from '../../primitives/ChamferCard';
import { Heading } from '../../primitives/Heading';
import { Text } from '../../primitives/Text';
import { StatTile } from '../StatTile';
import styles from './ProjectCard.module.css';

export interface ProjectCardProps {
  /** The page this card opens. */
  href: string;
  /** Project and what was done, in one line. It is the link's accessible name. */
  title: string;
  /** Semantic level of the title. 3 under a section heading. */
  level?: 2 | 3;
  /** Set for a French or Spanish card, e.g. "fr". */
  lang?: string;

  /** Position in the list, "01". Generate it from the list order. */
  index?: string;
  /** The problem, in one or two sentences. */
  problem?: string;
  /** The number that came out of it, with its unit: "40%", "<24 hrs". */
  impact?: string;
  /** What the number measures, in a few words. */
  impactLabel?: string;
  /** Text of the call to action. */
  cta?: string;
  /** Still image. */
  image?: string;
  /** Describes the image. Leave empty when the image is decoration. */
  alt?: string;
  /** Animated version (GIF) shown on hover and keyboard focus, never under reduced motion. */
  motion?: string;

  /** Each part can be switched off without removing its content. All default to on. */
  showImage?: boolean;
  showMotion?: boolean;
  showIndex?: boolean;
  showProblem?: boolean;
  showImpact?: boolean;
  showCta?: boolean;

  /** overlay = the caption sits on top of a full-bleed image (landing page). stacked = image above, caption below (lists, related work). */
  layout?: 'overlay' | 'stacked';
}

/** A linked card for a project. It only composes library pieces (Figure, ChamferCard, ArrowTag, Heading, Text, StatTile, Stack); every part is optional. */
export function ProjectCard({
  href,
  title,
  level = 3,
  lang,
  index,
  problem,
  impact,
  impactLabel,
  cta = 'View case study',
  image,
  alt = '',
  motion,
  showImage = true,
  showMotion = true,
  showIndex = true,
  showProblem = true,
  showImpact = true,
  showCta = true,
  layout = 'overlay',
}: ProjectCardProps) {
  const overlay = layout === 'overlay';

  return (
    <article className={`${styles.root} ${styles[layout]}`} data-hover-group="" lang={lang}>
      {showImage && image ? <Figure src={image} alt={alt} ratio={overlay ? 'fill' : '16/10'} motion={showMotion ? motion : undefined} /> : null}
      <div className={styles.caption}>
        <ChamferCard tone={overlay ? 'white' : 'tint'} cut={overlay ? 'lg' : 'md'} padding="lg">
          <Stack gap={2}>
            {showIndex && index ? <ArrowTag>{index}</ArrowTag> : null}
            <Heading level={level} size="h3">
              {/* With the call to action on, the title is plain text: one destination, one link. Without it, the title is the link. */}
              {showCta ? (
                title
              ) : (
                <a className={styles.titleLink} href={href}>
                  {title}
                </a>
              )}
            </Heading>
            {showProblem && problem ? <Text>{problem}</Text> : null}
            {showImpact && impact && impactLabel ? <StatTile tone="none" layout="inline" value={impact} label={impactLabel} /> : null}
            {showCta ? (
              <a className={styles.cta} href={href}>
                <ArrowTag arrow>{cta}</ArrowTag>
                {/* Gives the link its purpose when links are listed out of context. The visible words come first, so voice control still works. */}
                <span className="visually-hidden">: {title}</span>
              </a>
            ) : null}
          </Stack>
        </ChamferCard>
      </div>
      {/* Mouse and touch only: makes the whole card clickable. Keyboard and screen readers use the one real link: the call to action, or the title when the call to action is off. */}
      {/* eslint-disable-next-line jsx-a11y/anchor-has-content -- intentionally empty: hidden from assistive tech and the tab order, it only widens the click target */}
      <a className={styles.cover} href={href} aria-hidden="true" tabIndex={-1} />
    </article>
  );
}
