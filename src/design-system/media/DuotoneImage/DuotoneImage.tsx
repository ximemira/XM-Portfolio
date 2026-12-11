import { Text } from '../../primitives/Text';
import styles from './DuotoneImage.module.css';

export interface DuotoneImageProps {
  src: string;
  /** Describes the image. Say what the document shows and the finding, not "screenshot". */
  alt: string;
  /** Shape of the frame. The image is cropped to fit (object-fit: cover). */
  ratio?: '16/10' | '16/9' | '3/2' | '4/3' | '1/1';
  /** One line under the image. */
  caption?: string;
}

/** Mint duotone for working documents: sketches, wireframes, paper prototypes, research boards. Final UI screens stay in true colour. */
export function DuotoneImage({ src, alt, ratio = '16/10', caption }: DuotoneImageProps) {
  return (
    <figure className={styles.root}>
      <div className={`${styles.frame} ${styles[`ratio-${ratio.replace('/', '-')}`]}`}>
        <img className={styles.image} src={src} alt={alt} loading="lazy" decoding="async" />
      </div>
      {caption ? (
        <figcaption>
          <Text variant="small">{caption}</Text>
        </figcaption>
      ) : null}
    </figure>
  );
}
