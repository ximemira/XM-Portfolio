import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';

const meta = {
  title: 'Primitives/Text',
  component: Text,
  args: {
    children:
      'I built a triangular testing method that compared the redesigned flow against the benchmark with 25 participants, then reported what the numbers did and did not show.',
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Text>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Body: Story = {};
export const Lead: Story = { args: { variant: 'lead', children: 'This method combines expert review with task-based testing.' } };
export const Small: Story = { args: { variant: 'small', children: 'Figure 2. Value by effort grid, sprint 3.' } };
export const Eyebrow: Story = { args: { variant: 'eyebrow', children: 'Case study 1: Feature prioritization' } };
export const OnMint: Story = { globals: { backgrounds: { value: 'mint' } } };
export const OnYellow: Story = { globals: { backgrounds: { value: 'yellow' } } };

export const Strong: Story = { args: { strong: true, children: 'Figma' } };
