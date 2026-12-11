import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChamferCard } from './ChamferCard';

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
