import { Heading } from '../../primitives/Heading';
import { NodeLine } from '../../patterns/NodeLine';
import type { NodeLineProps } from '../../patterns/NodeLine';
import styles from './ImpactBand.module.css';

export interface ImpactBandProps extends Pick<NodeLineProps, 'items' | 'terminator'> {
  /** Band title. */
  title?: string;
  /** Show the title. Turn off when the page already has a heading right above the band. The band keeps its accessible name. */
  showTitle?: boolean;
  /** h3 = "My impact" style. label = small bold caps ("By the numbers"). */
  titleSize?: 'h3' | 'label';
  /** Semantic level of the title. 3 inside the Overview section (default), 2 when the band stands alone. */
  level?: 2 | 3;
  /** Colour of the line and diamonds. white (default) or ink; both show on the mint ground. */
  tone?: NodeLineProps['tone'];
}

/** Full-bleed mint band with a title above a NodeLine. Only the band lives here; the nodes are a NodeLine. */
export function ImpactBand({ title = 'My impact', showTitle = true, titleSize = 'h3', level = 3, items, tone = 'white', terminator = false }: ImpactBandProps) {
  return (
    <section aria-label={title} className={styles.root}>
      {showTitle ? (
        <div className={styles.title}>
          <Heading level={level} size={titleSize}>
            {title}
          </Heading>
        </div>
      ) : null}
      <NodeLine items={items} tone={tone} terminator={terminator} />
    </section>
  );
}
