import type { Meta, StoryObj } from '@storybook/react-vite';
import { TimelineNode } from './TimelineNode';
import { Stack } from '../../layout/Stack';

const meta = {
  title: 'Patterns/TimelineNode',
  component: TimelineNode,
  parameters: { layout: 'padded' },
  args: { value: '40%', text: 'Faster client onboarding' },
  // A node is a list item: it needs a list, and mint behind it (the line is white).
  decorators: [
    (Story, { parameters }) => (
      <div style={{ width: parameters.wide ? 'min(100%, 720px)' : 'min(100%, 320px)', padding: '24px 24px 24px 32px' }}>
        <Stack as="ol" direction="row" gap={3}>
          <Story />
        </Stack>
      </div>
    ),
  ],
  globals: { backgrounds: { value: 'mint' } },
} satisfies Meta<typeof TimelineNode>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Middle: Story = {};
export const Start: Story = { args: { position: 'start' } };
export const End: Story = { args: { position: 'end' } };

/** Key value alone. */
export const ValueOnly: Story = { args: { text: undefined, value: '300+' } };
/** Text alone, no number. */
export const TextOnly: Story = { args: { value: undefined, text: 'Design system adopted by 4 teams' } };
/** No content: just the diamond that ends a line. */
export const Terminator: Story = { args: { position: 'end', value: undefined, text: undefined } };

/** The three positions side by side, joined into one line. */
export const WholeLine: Story = {
  parameters: { wide: true },
  render: () => (
    <>
      <TimelineNode position="start" value="40%" text="Faster onboarding" />
      <TimelineNode value="300+" text="Forms in one system" />
      <TimelineNode position="end" value="10+ yrs" />
    </>
  ),
};
