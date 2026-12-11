import type { Meta, StoryObj } from '@storybook/react-vite';
import { LineNode } from './LineNode';
import { Stack } from '../../layout/Stack';

const meta = {
  title: 'Patterns/LineNode',
  component: LineNode,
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
} satisfies Meta<typeof LineNode>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Middle: Story = {};
/** Ink line and diamonds, for white, mint or yellow grounds. */
export const InkOnWhite: Story = { args: { tone: 'ink' }, globals: { backgrounds: { value: 'white' } } };
export const InkOnMint: Story = { args: { tone: 'ink' } };
export const Start: Story = { args: { position: 'start' } };
export const End: Story = { args: { position: 'end' } };

/** Key value alone. */
export const ValueOnly: Story = { args: { text: undefined, value: '300+' } };
/** Text alone, no number. */
export const TextOnly: Story = { args: { value: undefined, text: 'Design system adopted by 4 teams' } };
/** No content: just the diamond that ends a line. */
export const Terminator: Story = { args: { position: 'end', value: undefined, text: undefined } };

/** The three positions side by side, joined into one line. Prefer NodeLine, which does this for you. */
export const WholeLine: Story = {
  parameters: { wide: true },
  render: () => (
    <>
      <LineNode position="start" value="40%" text="Faster onboarding" />
      <LineNode value="300+" text="Forms in one system" />
      <LineNode position="end" value="10+ yrs" />
    </>
  ),
};
