import { Label } from '../../primitives/Label';
import { Stack } from '../../layout/Stack';
import styles from './StatTile.module.css';

export interface StatTileProps {
  /** The number, with its unit: "85%", "+0.8", "3.2/5", "N=25". */
  value: string;
  /** Three words or fewer. Leave it out for a key value on its own. */
  label?: string;
  /** A coloured tile, or `none`: the number and label alone, with no box (inside a card, on a band). */
  tone?: 'yellow' | 'mint' | 'tint' | 'none';
  /** stacked = label under the number. inline = label beside it, in small caps, lined up on the baseline. */
  layout?: 'stacked' | 'inline';
}

/** A big number with a short label. Group tiles in a row ("A: vs benchmark", "B: learning effect"). */
export function StatTile({ value, label, tone = 'yellow', layout = 'stacked' }: StatTileProps) {
  return (
    <div className={`${styles.root} ${styles[tone]}`}>
      {layout === 'inline' ? (
        <Stack direction="row" align="baseline" wrap gap={2}>
          <p className={styles.value}>{value}</p>
          {label ? <Label as="p">{label}</Label> : null}
        </Stack>
      ) : (
        <>
          <p className={styles.value}>{value}</p>
          {label ? <p className={styles.label}>{label}</p> : null}
        </>
      )}
    </div>
  );
}
