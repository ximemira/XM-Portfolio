import type { Meta, StoryObj } from '@storybook/react-vite';
import { DiamondList } from './DiamondList';

const meta = {
  title: 'Patterns/DiamondList',
  component: DiamondList,
  args: {
    items: [
      'Mapped the benchmark against four direct competitors',
      'Scored each flow against the ten Nielsen heuristics',
      'Prioritised features on a value by effort grid',
    ],
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof DiamondList>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Ordered: Story = { args: { ordered: true } };
export const WithLeadIns: Story = {
  args: {
    items: [
      { lead: 'Research.', text: 'Interviews with 12 participants.' },
      { lead: 'Design.', text: 'Three rounds of paper prototypes.' },
    ],
  },
};
export const OnMint: Story = { globals: { backgrounds: { value: 'mint' } } };
export const OnYellow: Story = { globals: { backgrounds: { value: 'yellow' } } };
