import { Text } from '../../primitives/Text';
import { StatTile } from '../StatTile';
import styles from './LineNode.module.css';

export interface LineNodeProps {
  /** start = the line begins at this node. middle = the line passes through. end = the line runs across the node and stops on a second diamond at its far edge. */
  position?: 'start' | 'middle' | 'end';
  /** Colour of the line and of its diamonds, which are always the same. white on mint or ink grounds; ink on white, mint or yellow. */
  tone?: 'white' | 'ink';
  /** The key value, with its unit: "40%", "300+", "10+ yrs". */
  value?: string;
  /** What the value means, or, with no value, a short phrase on its own. */
  text?: string;
}

/**
 * One diamond on a line, with a key value and/or text under it. The parts of a `NodeLine`:
 * a start node, middle nodes and an end node. With no value and no text it is just the diamond (a line terminator).
 */
export function LineNode({ position = 'middle', tone = 'white', value, text }: LineNodeProps) {
  const empty = !value && !text;
  return (
    <li className={`${styles.root} ${styles[position]} ${styles[`tone-${tone}`]} ${empty ? styles.empty : ''}`}>
      {/* The end node has a diamond at each end: the usual one above its content, and one closing the line. */}
      {position === 'end' && !empty ? <span className={styles.endMarker} aria-hidden="true" /> : null}
      {value ? <StatTile tone="none" value={value} label={text} /> : text ? <Text>{text}</Text> : null}
    </li>
  );
}
