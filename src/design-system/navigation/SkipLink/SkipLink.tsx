import styles from './SkipLink.module.css';

export interface SkipLinkProps {
  /** id of the main landmark this link jumps to. */
  targetId?: string;
  children?: string;
}

/** First focusable element on every page. Hidden until it receives keyboard focus. */
export function SkipLink({ targetId = 'main', children = 'Skip to main content' }: SkipLinkProps) {
  return (
    <a className={styles.root} href={`#${targetId}`}>
      {children}
    </a>
  );
}
