import type { Meta, StoryObj } from '@storybook/react-vite';
import { NodeLine } from './NodeLine';

const meta = {
  title: 'Patterns/NodeLine',
  component: NodeLine,
  parameters: { layout: 'padded' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['white', 'ink'] },
    terminator: { control: 'boolean' },
  },
  args: {
    items: [
      { value: '40%', text: 'Faster client onboarding' },
      { value: '80+', text: 'Components owned and maintained' },
      { value: '300+', text: 'Forms redesigned into one system' },
      { value: '10+ yrs', text: 'Across design and research' },
    ],
  },
  globals: { backgrounds: { value: 'mint' } },
} satisfies Meta<typeof NodeLine>;
export default meta;

type Story = StoryObj<typeof meta>;

/** White line and diamonds on mint. */
export const WhiteOnMint: Story = {};
/** Ink (black) line and diamonds: on mint, white or yellow. */
export const InkOnMint: Story = { args: { tone: 'ink' } };
export const InkOnWhite: Story = { args: { tone: 'ink' }, globals: { backgrounds: { value: 'white' } } };
export const InkOnYellow: Story = { args: { tone: 'ink' }, globals: { backgrounds: { value: 'yellow' } } };
/** Closed by a bare diamond. */
export const WithTerminator: Story = { args: { terminator: true, items: [{ value: '40%', text: 'Faster onboarding' }, { value: '80+', text: 'Components' }, { value: '300+', text: 'Forms' }] } };
export const ValuesOnly: Story = { args: { items: [{ value: '40%' }, { value: '80+' }, { value: '300+' }, { value: '10+ yrs' }] } };
export const TextOnly: Story = { args: { items: ['Completion up to 85% (N=25)', 'Time on task down 50%', 'Tickets down 30% in 3 months', 'Adopted by 4 teams'] } };
export const Mixed: Story = { args: { items: [{ value: '85%', text: 'Completion (N=25)' }, { value: '−50%' }, 'Adopted by 4 teams', { value: '3', text: 'Languages' }] } };
