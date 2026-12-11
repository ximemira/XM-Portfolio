import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from './Stack';
import { ArrowTag } from '../../primitives/ArrowTag';
import { Text } from '../../primitives/Text';

const meta = {
  title: 'Layout/Stack',
  component: Stack,
  args: {
    children: [
      <ArrowTag key="a">01</ArrowTag>,
      <Text key="b">One short paragraph.</Text>,
      <Text key="c" variant="small">
        A caption.
      </Text>,
    ],
  },
} satisfies Meta<typeof Stack>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Column: Story = {};
export const Row: Story = { args: { direction: 'row', align: 'center', gap: 3 } };
export const WrappingRow: Story = { args: { direction: 'row', wrap: true, gap: 1 }, decorators: [(S) => <div style={{ width: 240 }}><S /></div>] };
export const Baseline: Story = {
  args: {
    direction: 'row',
    align: 'baseline',
    children: [
      <span key="n" style={{ fontSize: 48, fontWeight: 800 }}>
        40%
      </span>,
      <span key="l">faster onboarding</span>,
    ],
  },
};
export const AsList: Story = {
  args: {
    as: 'ul',
    gap: 1,
    children: [<li key="a">First</li>, <li key="b">Second</li>, <li key="c">Third</li>],
  },
};
export const OnMint: Story = { globals: { backgrounds: { value: 'mint' } } };
