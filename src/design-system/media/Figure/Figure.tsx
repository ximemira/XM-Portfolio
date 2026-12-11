import { Text } from '../../primitives/Text';
import styles from './Figure.module.css';

export interface FigureProps {
  src: string;
  /** Describes the image. Say what it shows and what it proved, not "screenshot". Use "" only when the image is decoration. */
  alt: string;
  /** Shape of the frame; the image is cropped to fit. `fill` covers the nearest positioned parent (cards). */
  ratio?: '16/10' | '16/9' | '3/2' | '4/3' | '1/1' | 'fill';
  /** none = true colour (final UI screens, photos). duotone = mint two-colour print for working documents. */
  treatment?: 'none' | 'duotone';
  /** Animated version (GIF) that fades in over the still on hover or focus of its hover group. Hidden under reduced motion. */
  motion?: string;
  /** One line under the image. */
  caption?: string;
}

/** An image with a frame, an optional caption and an optional hover animation. One component for screenshots, photos and mint duotone working documents. */
export function Figure({ src, alt, ratio = '16/10', treatment = 'none', motion, caption }: FigureProps) {
  const fill = ratio === 'fill';
  return (
    <figure className={`${styles.root} ${fill ? styles.fill : ''}`}>
      <div className={`${styles.frame} ${styles[`treatment-${treatment}`]} ${fill ? styles.fill : styles[`ratio-${ratio.replace('/', '-')}`]}`}>
        <img className={styles.image} src={src} alt={alt} loading="lazy" decoding="async" />
        {motion ? <img className={`${styles.image} ${styles.motion}`} src={motion} alt="" aria-hidden="true" loading="lazy" decoding="async" /> : null}
      </div>
      {caption ? (
        <figcaption className={styles.caption}>
          <Text variant="small">{caption}</Text>
        </figcaption>
      ) : null}
    </figure>
  );
}
