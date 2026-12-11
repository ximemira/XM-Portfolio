import { ArrowTag } from '../../primitives/ArrowTag';
import { ChamferCard } from '../../primitives/ChamferCard';
import { Heading } from '../../primitives/Heading';
import { Label } from '../../primitives/Label';
import { Text } from '../../primitives/Text';
import styles from './ProjectCard.module.css';

export interface ProjectCardProps {
  /** The case-study page this card opens. */
  href: string;
  /** Position in the list, "01". Generated from the list order, never typed by hand. */
  index: string;
  /** Client or project and what was done, in one line. */
  title: string;
  /** The problem, in one or two sentences. */
  problem: string;
  /** The number that came out of it, with its unit: "40%", "<24 hrs". */
  impact: string;
  /** What the number measures, in a few words. */
  impactLabel: string;
  /** Still image. Fills the card. */
  image: string;
  /** Describes the image for people who cannot see it. */
  alt: string;
  /** Optional animated version (GIF). Shown on hover and keyboard focus, never under reduced motion. */
  motion?: string;
  /** Text of the call to action. */
  cta?: string;
  /** Semantic level of the title. 3 under a section heading. */
  level?: 2 | 3;
  /** Set for a French or Spanish title, e.g. "fr". */
  lang?: string;
}

/** A project on the landing page: full-bleed image, a chamfered white caption, the problem and the number it produced. The whole card is one link. */
export function ProjectCard({ href, index, title, problem, impact, impactLabel, image, alt, motion, cta = 'View case study', level = 3, lang }: ProjectCardProps) {
  return (
    <article className={styles.root}>
      <div className={styles.media}>
        <img className={styles.still} src={image} alt={alt} loading="lazy" decoding="async" />
        {motion ? <img className={styles.motion} src={motion} alt="" aria-hidden="true" loading="lazy" decoding="async" /> : null}
      </div>
      <div className={styles.caption}>
        <ChamferCard tone="white" cut="lg" padding="lg">
          <div className={styles.stack}>
            <div>
              <ArrowTag>{index}</ArrowTag>
            </div>
            <div className={styles.title} lang={lang}>
              <Heading level={level} size="h3">
                {/* The link covers the whole card (see .link::after), so its name is just the title. */}
                <a className={styles.link} href={href}>
                  {title}
                </a>
              </Heading>
            </div>
            <Text lang={lang}>{problem}</Text>
            <p className={styles.impact}>
              <span className={styles.value}>{impact}</span>
              <Label>{impactLabel}</Label>
            </p>
            <div aria-hidden="true">
              <ArrowTag>
                {cta} <span className={styles.arrow}>→</span>
              </ArrowTag>
            </div>
          </div>
        </ChamferCard>
      </div>
    </article>
  );
}
