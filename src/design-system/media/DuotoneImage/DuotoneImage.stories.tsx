import type { Meta, StoryObj } from '@storybook/react-vite';
import { DuotoneImage } from './DuotoneImage';
import paperToWeb from '../../../assets/projects/paper-to-web.png?url';

const meta = {
  title: 'Media/DuotoneImage',
  component: DuotoneImage,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ width: 'min(100%, 640px)' }}>
        <Story />
      </div>
    ),
  ],
  args: { src: paperToWeb, alt: 'Chapter covers of the editorial site laid out as a paper prototype' },
} satisfies Meta<typeof DuotoneImage>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithCaption: Story = { args: { caption: 'Paper prototype, tested with 5 readers.' } };
export const Square: Story = { args: { ratio: '1/1' } };
export const Wide: Story = { args: { ratio: '16/9' } };
