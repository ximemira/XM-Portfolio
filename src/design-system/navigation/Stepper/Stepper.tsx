import { useRef } from 'react';
import type { KeyboardEvent } from 'react';
import styles from './Stepper.module.css';

export interface StepperStep {
  /** The rail name: Overview, Exploration, Definition, Brand identity, Testing, Impact. */
  label: string;
  /** Anchor of the section it jumps to, e.g. "#exploration". */
  href: string;
}

export interface StepperProps {
  /** Accessible name of the navigation landmark. */
  label?: string;
  steps: StepperStep[];
  /** Index of the section the reader is in. Set it from scroll position or the URL hash. */
  activeIndex?: number;
  /** Stays at the top of the viewport while the page scrolls. */
  sticky?: boolean;
}

/** Numbered case-study navigation that mirrors the rail names. Links jump to sections; arrow keys move between steps. */
export function Stepper({ label = 'Case study sections', steps, activeIndex = 0, sticky = false }: StepperProps) {
  const listRef = useRef<HTMLOListElement>(null);

  function onKeyDown(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    const links = Array.from(listRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []);
    const last = links.length - 1;
    const target =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? Math.min(index + 1, last)
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? Math.max(index - 1, 0)
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : -1;
    if (target === -1) return;
    event.preventDefault();
    links[target].focus();
  }

  return (
    <nav aria-label={label} className={`${styles.root} ${sticky ? styles.sticky : ''}`}>
      <ol role="list" ref={listRef} className={styles.list}>
        {steps.map((step, index) => {
          const active = index === activeIndex;
          return (
            <li key={step.href} className={styles.item}>
              <a
                href={step.href}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`${styles.step} ${active ? styles.active : ''}`}
                {...(active ? { 'aria-current': 'step' as const } : {})}
              >
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className={styles.name}>{step.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
