import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Button } from './Button';

const meta = {
  title: 'Primitives/Button',
  component: Button,
  args: { children: 'View my work' },
} satisfies Meta<typeof Button>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = { args: { variant: 'primary' } };
export const Accent: Story = { args: { variant: 'accent' } };
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Disabled: Story = { args: { disabled: true } };
export const AsLink: Story = { args: { href: '/work/', children: 'Selected work' } };
export const ExternalLink: Story = {
  args: { href: 'https://www.linkedin.com/', external: true, variant: 'secondary', children: 'LinkedIn' },
};

/** Accent and secondary sit on the surfaces they are designed for: check contrast and focus on each. */
export const OnMint: Story = {
  args: { variant: 'secondary' },
  globals: { backgrounds: { value: 'mint' } },
};
export const OnYellow: Story = {
  args: { variant: 'primary' },
  globals: { backgrounds: { value: 'yellow' } },
};

const onUnlock = fn();
const onNever = fn();

/** Interaction test: runs in the browser as part of `npm run test:stories`. */
export const ClickAndKeyboard: Story = {
  args: { onClick: onUnlock, children: 'Unlock' },
  beforeEach: () => onUnlock.mockClear(),
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Unlock' });
    await userEvent.click(button);
    await expect(onUnlock).toHaveBeenCalledTimes(1);
    await userEvent.tab(); // moves focus away
    await userEvent.tab({ shift: true }); // and back to the button
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(onUnlock).toHaveBeenCalledTimes(2);
  },
};

export const DisabledDoesNothing: Story = {
  args: { onClick: onNever, disabled: true, children: 'Unlock' },
  beforeEach: () => onNever.mockClear(),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button'));
    await expect(onNever).not.toHaveBeenCalled();
  },
};
