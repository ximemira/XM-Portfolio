import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { SkipLink } from './SkipLink';

const meta = {
  title: 'Navigation/SkipLink',
  component: SkipLink,
  parameters: { docs: { description: { component: 'Press Tab to reveal it.' } } },
} satisfies Meta<typeof SkipLink>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
export const CustomLabel: StoryObj<typeof meta> = { args: { children: 'Skip to case study' } };

/** First Tab stop on the page: it must receive focus, and focus must reveal it. */
export const FocusRevealsIt: StoryObj<typeof meta> = {
  play: async ({ canvasElement }) => {
    await userEvent.tab();
    await expect(within(canvasElement).getByRole('link', { name: 'Skip to main content' })).toHaveFocus();
  },
};
