import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChamferCard } from './ChamferCard';
import { Stack } from '../../layout/Stack';
import { IconBadge } from '../IconBadge';
import { Text } from '../Text';
import xmind from '../../../assets/tools/xmind-mono.png?url';
import mural from '../../../assets/tools/mural-mono.png?url';
import adobe from '../../../assets/tools/adobe-mono.png?url';

const meta = {
  title: 'Primitives/ChamferCard',
  component: ChamferCard,
  args: { children: 'Five of six participants finished the task without help.' },
  decorators: [(Story) => <div style={{ width: 360 }}><Story /></div>],
} satisfies Meta<typeof ChamferCard>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Tint: Story = {};
export const Mint: Story = { args: { tone: 'mint' } };
export const Yellow: Story = { args: { tone: 'yellow' } };
export const WhiteOnMint: Story = { args: { tone: 'white' }, globals: { backgrounds: { value: 'mint' } } };
export const LargeCut: Story = { args: { cut: 'lg', padding: 'lg' } };
export const SmallCut: Story = { args: { cut: 'sm', padding: 'sm' } };

/** Colour feedback on hover. Decorative: the card is not interactive and nothing depends on it. */
export const HoverYellow: Story = { args: { hover: 'yellow' } };

/**
 * Recipe, not a component: the landing page's tool tile is a ChamferCard (tint, small cut, yellow hover)
 * holding an IconBadge (logo, no circle) and two Text lines inside a Stack.
 */
function ToolTile({ logo, name, category }: { logo: string; name: string; category: string }) {
  return (
    <ChamferCard as="li" tone="tint" cut="sm" padding="sm" hover="yellow">
      <Stack direction="row" align="center" gap={2}>
        <IconBadge icon={<img src={logo} alt="" />} tone="none" size="xs" />
        <Stack gap={1}>
          <Text strong>{name}</Text>
          <Text variant="small">{category}</Text>
        </Stack>
      </Stack>
    </ChamferCard>
  );
}

export const ToolTileRecipe: Story = {
  render: () => (
    <Stack as="ul" gap={1}>
      <ToolTile logo={xmind} name="XMind" category="Mind mapping" />
      <ToolTile logo={mural} name="Mural" category="Workshops" />
      <ToolTile logo={adobe} name="Adobe" category="Visual design" />
    </Stack>
  ),
  decorators: [(Story) => <div style={{ width: 280 }}><Story /></div>],
};

export const ToolTileRecipeOnMint: Story = { ...ToolTileRecipe, globals: { backgrounds: { value: 'mint' } } };
