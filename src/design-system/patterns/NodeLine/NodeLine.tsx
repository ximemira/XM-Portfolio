import { Stack } from '../../layout/Stack';
import { LineNode } from '../LineNode';
import styles from './NodeLine.module.css';

export interface NodeLineItem {
  /** The key value, with its unit. */
  value?: string;
  /** What it means, or a short phrase on its own. */
  text?: string;
}

export interface NodeLineProps {
  /** Three to five nodes. A plain string is text only. The first is the start node and the last the end node. */
  items: (string | NodeLineItem)[];
  /** Colour of the line and of every diamond (the same). white on mint or ink grounds; ink on white, mint or yellow. */
  tone?: 'white' | 'ink';
  /** Close the line with a bare diamond after the last item (every item is then a start or middle node). */
  terminator?: boolean;
}

/** A line with a diamond node per item, each with a key value and/or text. Built from LineNode: start, middle and end join into one line. */
export function NodeLine({ items, tone = 'white', terminator = false }: NodeLineProps) {
  const nodes = items.map((item) => (typeof item === 'string' ? { text: item } : item));
  const last = nodes.length - 1;
  return (
    <div className={styles.root}>
      <Stack as="ol" direction="row" gap={3}>
        {nodes.map((node, index) => (
          <LineNode
            key={`${node.value ?? ''}|${node.text ?? ''}`}
            position={index === 0 ? 'start' : index === last && !terminator ? 'end' : 'middle'}
            tone={tone}
            value={node.value}
            text={node.text}
          />
        ))}
        {terminator ? <LineNode position="end" tone={tone} /> : null}
      </Stack>
    </div>
  );
}
