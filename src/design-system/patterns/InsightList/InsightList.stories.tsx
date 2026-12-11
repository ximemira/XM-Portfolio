import type { Meta, StoryObj } from '@storybook/react-vite';
import { InsightList } from './InsightList';

const meta = {
  title: 'Patterns/InsightList',
  component: InsightList,
  args: {
    title: 'Critical insights',
    items: [
      { lead: 'Context before features', text: 'I overestimated visual relationships and underestimated the need for verbal contextualisation.' },
      { lead: 'Measure the miss', text: 'I reported the two tasks participants failed, not only the 85% who finished.' },
    ],
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof InsightList>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const OnMint: Story = { globals: { backgrounds: { value: 'mint' } } };
export const OnYellow: Story = { globals: { backgrounds: { value: 'yellow' } } };
