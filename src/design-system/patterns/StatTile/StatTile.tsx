import styles from './StatTile.module.css';

export interface StatTileProps {
  /** The number, with its unit: "85%", "+0.8", "3.2/5", "N=25". */
  value: string;
  /** Three words or fewer. */
  label: string;
  tone?: 'yellow' | 'mint' | 'tint';
}

/** A big number with a short label. Group tiles in a row ("A: vs benchmark", "B: learning effect"). */
export function StatTile({ value, label, tone = 'yellow' }: StatTileProps) {
  return (
    <div className={`${styles.root} ${styles[tone]}`}>
      <p className={styles.value}>{value}</p>
      <p className={styles.label}>{label}</p>
    </div>
  );
}
