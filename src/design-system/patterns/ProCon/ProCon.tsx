import styles from './ProCon.module.css';

export interface ProConProps {
  pros?: readonly string[];
  cons?: readonly string[];
}

/** ▲ pro and ▼ con markers. Each is a shape plus hidden text ("Pro:" / "Con:"), never colour alone. */
export function ProCon({ pros = [], cons = [] }: ProConProps) {
  return (
    <ul className={styles.root} role="list">
      {pros.map((text) => (
        <li key={`pro-${text}`} className={`${styles.item} ${styles.pro}`}>
          <span className="visually-hidden">Pro: </span>
          {text}
        </li>
      ))}
      {cons.map((text) => (
        <li key={`con-${text}`} className={`${styles.item} ${styles.con}`}>
          <span className="visually-hidden">Con: </span>
          {text}
        </li>
      ))}
    </ul>
  );
}
