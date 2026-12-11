import type { Meta, StoryObj } from '@storybook/react-vite';
import { Mail, Search, Users } from 'lucide-react';
import { IconBadge } from './IconBadge';
import mural from '../../../assets/tools/mural-mono.png?url';

const meta = {
  title: 'Primitives/IconBadge',
  component: IconBadge,
  args: { icon: <Search strokeWidth={2} />, label: 'Research' },
} satisfies Meta<typeof IconBadge>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Mint: Story = {};
export const Yellow: Story = { args: { tone: 'yellow', icon: <Users strokeWidth={2} />, label: 'Testing' } };
export const Small: Story = { args: { size: 'sm', icon: <Mail strokeWidth={2} />, label: 'Contact' } };
export const WithoutLabel: Story = { args: { label: undefined } };
export const YellowOnMint: Story = { args: { tone: 'yellow' }, globals: { backgrounds: { value: 'mint' } } };

export const ExtraSmall: Story = { args: { size: 'xs' } };
/** A logo alone, with no circle: the tool tiles. Use an `<img alt="">`; the name sits beside it. */
export const LogoNoCircle: Story = { args: { icon: <img src={mural} alt="" />, tone: 'none', size: 'xs', label: undefined } };
