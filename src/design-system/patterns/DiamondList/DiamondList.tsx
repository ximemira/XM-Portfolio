import styles from './DiamondList.module.css';

export type DiamondListItem = string | { lead: string; text: string };

export interface DiamondListProps {
  /** A string, or `{ lead, text }` for a bold lead-in followed by the sentence. Keep to 4 items or fewer. */
  items: readonly DiamondListItem[];
  /** Numbers instead of diamonds, for steps that happen in order. */
  ordered?: boolean;
}

/** A list whose bullet is the ◆ diamond. */
export function DiamondList({ items, ordered = false }: DiamondListProps) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    // role="list" keeps list semantics in Safari/VoiceOver, which drops them when list-style is none.
    <Tag className={`${styles.root} ${ordered ? styles.ordered : styles.bulleted}`} role="list">
      {items.map((item) => {
        const key = typeof item === 'string' ? item : item.lead;
        return (
          <li key={key} className={styles.item}>
            {typeof item === 'string' ? (
              item
            ) : (
              <>
                <strong>{item.lead}</strong> {item.text}
              </>
            )}
          </li>
        );
      })}
    </Tag>
  );
}
