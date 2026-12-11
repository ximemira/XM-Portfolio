import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrowTag } from './ArrowTag';

const meta = {
  title: 'Primitives/ArrowTag',
  component: ArrowTag,
  args: { children: 'Case study 1/3' },
} satisfies Meta<typeof ArrowTag>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Yellow: Story = {};
export const Mint: Story = { args: { tone: 'mint', children: 'Figma' } };
export const YellowOnMint: Story = { globals: { backgrounds: { value: 'mint' } } };
