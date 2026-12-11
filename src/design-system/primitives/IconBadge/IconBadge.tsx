import type { ReactNode } from 'react';
import styles from './IconBadge.module.css';

export interface IconBadgeProps {
  /** An icon element (`<Mail />` from lucide-react) or a logo `<img alt="" />`. Decorative: it is hidden from assistive tech. */
  icon: ReactNode;
  /** Visible caption under the badge. Without it the badge must sit next to text that names it. */
  label?: string;
  /** none = the icon or logo alone, with no circle (tool logos). */
  tone?: 'mint' | 'yellow' | 'none';
  size?: 'xs' | 'sm' | 'md';
}

/** Icon in a solid circle. The only circle in the system besides flow nodes. */
export function IconBadge({ icon, label, tone = 'mint', size = 'md' }: IconBadgeProps) {
  return (
    <div className={`${styles.root} ${styles[size]}`}>
      <span className={`${styles.badge} ${styles[tone]}`} aria-hidden="true">
        {icon}
      </span>
      {label ? <span className={styles.label}>{label}</span> : null}
    </div>
  );
}
