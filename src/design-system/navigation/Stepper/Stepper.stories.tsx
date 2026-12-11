import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Stepper } from './Stepper';

const steps = [
  { label: 'Overview', href: '#overview' },
  { label: 'Exploration', href: '#exploration' },
  { label: 'Definition', href: '#definition' },
  { label: 'Brand identity', href: '#brand-identity' },
  { label: 'Testing', href: '#testing' },
  { label: 'Impact', href: '#impact' },
];

const meta = {
  title: 'Navigation/Stepper',
  component: Stepper,
  parameters: { layout: 'fullscreen' },
  args: { steps, activeIndex: 0 },
} satisfies Meta<typeof Stepper>;
export default meta;

type Story = StoryObj<typeof meta>;

export const FirstStep: Story = {};
export const MiddleStep: Story = { args: { activeIndex: 2 } };
export const Sticky: Story = { args: { sticky: true, activeIndex: 3 } };
export const OnMint: Story = { globals: { backgrounds: { value: 'mint' } } };

/** Interaction test: arrow keys, Home and End move focus between the steps. */
export const ArrowKeys: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole('link', { name: /Overview/ });
    first.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('link', { name: /Exploration/ })).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(canvas.getByRole('link', { name: /Impact/ })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}'); // stays on the last step
    await expect(canvas.getByRole('link', { name: /Impact/ })).toHaveFocus();
    await userEvent.keyboard('{Home}');
    await expect(first).toHaveFocus();
  },
};
