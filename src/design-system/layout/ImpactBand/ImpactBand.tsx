import { Heading } from '../../primitives/Heading';
import { Stack } from '../Stack';
import { TimelineNode } from '../../patterns/TimelineNode';
import styles from './ImpactBand.module.css';

export interface ImpactItem {
  /** The key value, with its unit. */
  value?: string;
  /** What it means, or a short phrase on its own. */
  text?: string;
}

export interface ImpactBandProps {
  /** Band title. */
  title?: string;
  /** Show the title. Turn off when the page already has a heading right above the band. The band keeps its accessible name. */
  showTitle?: boolean;
  /** h3 = "My impact" style. label = small bold caps ("By the numbers"). */
  titleSize?: 'h3' | 'label';
  /** Semantic level of the title. 3 inside the Overview section (default), 2 when the band stands alone. */
  level?: 2 | 3;
  /** Four or five nodes. A plain string is text only. The first is the start node and the last the end node. */
  items: (string | ImpactItem)[];
  /** Close the line with a bare diamond after the last item (every item is then a start or middle node). */
  terminator?: boolean;
}

/** Full-bleed mint band: diamond nodes on a white line, each with a key value and/or text. Built from TimelineNode. */
export function ImpactBand({ title = 'My impact', showTitle = true, titleSize = 'h3', level = 3, items, terminator = false }: ImpactBandProps) {
  const nodes = items.map((item) => (typeof item === 'string' ? { text: item } : item));
  const lastIndex = nodes.length - 1;
  return (
    <section aria-label={title} className={styles.root}>
      {showTitle ? (
        <div className={styles.title}>
          <Heading level={level} size={titleSize}>
            {title}
          </Heading>
        </div>
      ) : null}
      <Stack as="ol" direction="row" gap={3}>
        {nodes.map((node, index) => (
          <TimelineNode
            key={`${node.value ?? ''}${node.text ?? ''}`}
            position={index === 0 ? 'start' : index === lastIndex && !terminator ? 'end' : 'middle'}
            value={node.value}
            text={node.text}
          />
        ))}
        {terminator ? <TimelineNode position="end" /> : null}
      </Stack>
    </section>
  );
}
