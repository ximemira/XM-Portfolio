import type { ReactNode } from 'react';
import styles from './SummaryTable.module.css';

export interface SummaryRow {
  key: string;
  value: ReactNode;
}

export interface SummaryTableProps {
  /** Names the table for assistive tech (not shown), e.g. "Project summary". */
  caption: string;
  rows: readonly SummaryRow[];
}

/** At-a-glance key/value project summary on yellow rows: Project, My role, Methods, Tools. */
export function SummaryTable({ caption, rows }: SummaryTableProps) {
  return (
    <table className={styles.root}>
      <caption className="visually-hidden">{caption}</caption>
      <tbody>
        {rows.map((row) => (
          <tr key={row.key} className={styles.row}>
            <th scope="row" className={styles.key}>
              {row.key}
            </th>
            <td className={styles.value}>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
