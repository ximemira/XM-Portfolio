import type { CSSProperties } from 'react';
import styles from './HighlightFrame.module.css';

export interface HighlightFrameProps {
  /** Position and size as a percentage of the image it sits on (0 to 100). */
  top: number;
  left: number;
  width: number;
  height: number;
  /** Tilt in degrees. Negative is counter-clockwise. */
  rotate?: number;
  /** What the frame points at ("Progress timeline"). Omit when the nearby text already says it: the frame is then hidden from assistive tech. */
  label?: string;
}

/** A tilted yellow outline that points at one detail of a screenshot. One per image. Place it inside a relatively positioned wrapper that also holds the image. */
export function HighlightFrame({ top, left, width, height, rotate = -8, label }: HighlightFrameProps) {
  // Geometry is a runtime value, so it is passed as CSS variables and only used by HighlightFrame.module.css.
  const geometry = {
    '--hf-top': `${top}%`,
    '--hf-left': `${left}%`,
    '--hf-width': `${width}%`,
    '--hf-height': `${height}%`,
    '--hf-rotate': `${rotate}deg`,
  } as CSSProperties;
  return label ? (
    // eslint-disable-next-line react/forbid-dom-props -- runtime geometry only, as CSS variables
    <div role="img" aria-label={label} className={styles.root} style={geometry} />
  ) : (
    // eslint-disable-next-line react/forbid-dom-props -- runtime geometry only, as CSS variables
    <div aria-hidden="true" className={styles.root} style={geometry} />
  );
}
