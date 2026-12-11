import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link';

const meta = {
  title: 'Primitives/Link',
  component: Link,
  args: { href: '/work/', children: 'Read the case study' },
} satisfies Meta<typeof Link>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const External: Story = { args: { href: 'https://www.linkedin.com/', external: true, children: 'LinkedIn' } };
export const OnMint: Story = { globals: { backgrounds: { value: 'mint' } } };
export const OnYellow: Story = { globals: { backgrounds: { value: 'yellow' } } };
