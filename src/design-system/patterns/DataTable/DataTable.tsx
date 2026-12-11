import type { ReactNode } from 'react';
import styles from './DataTable.module.css';

export interface DataTableProps {
  /** Names the table. Shown above it when `captionVisible`, otherwise only for assistive tech. */
  caption: string;
  captionVisible?: boolean;
  headers: readonly string[];
  /** Each row has one cell per header. */
  rows: readonly (readonly ReactNode[])[];
  /** Treat the first cell of every row as that row's header (recommended when it names the row). */
  rowHeaders?: boolean;
  /** Bold the last column, e.g. the result or score. */
  emphasizeLastColumn?: boolean;
}

/** A comparison or scoring table (heuristic scores, benchmark matrix, test method table). */
export function DataTable({
  caption,
  captionVisible = false,
  headers,
  rows,
  rowHeaders = true,
  emphasizeLastColumn = false,
}: DataTableProps) {
  const last = headers.length - 1;
  return (
    // Wide tables scroll sideways; the region is focusable so keyboard users can scroll it.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div className={styles.scroll} role="region" aria-label={caption} tabIndex={0}>
      <table className={styles.root}>
        <caption className={captionVisible ? styles.caption : 'visually-hidden'}>{caption}</caption>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className={styles.columnHeader}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={String(row[0])} className={styles.row}>
              {row.map((cell, index) => {
                const className = `${styles.cell} ${emphasizeLastColumn && index === last ? styles.strong : ''}`;
                return rowHeaders && index === 0 ? (
                  <th key={headers[index]} scope="row" className={`${className} ${styles.rowHeader}`}>
                    {cell}
                  </th>
                ) : (
                  <td key={headers[index]} className={className}>
                    {cell}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
