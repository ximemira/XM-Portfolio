import type { Meta, StoryObj } from '@storybook/react-vite';
import { Figure } from './Figure';
import paperToWeb from '../../../assets/projects/paper-to-web.png?url';
import scrivenStill from '../../../assets/projects/scriven-still.png?url';
import scrivenMotion from '../../../assets/projects/scriven.gif?url';

const meta = {
  title: 'Media/Figure',
  component: Figure,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div style={{ width: 'min(100%, 640px)' }}>
        <Story />
      </div>
    ),
  ],
  args: { src: paperToWeb, alt: 'Chapter covers of the editorial site' },
} satisfies Meta<typeof Figure>;
export default meta;

type Story = StoryObj<typeof meta>;

/** True colour: final UI screens and photos. */
export const TrueColour: Story = { args: { caption: 'Final chapter covers, responsive.' } };
/** Mint duotone: sketches, wireframes, paper prototypes, research boards. */
export const Duotone: Story = { args: { treatment: 'duotone', alt: 'Chapter covers laid out as a paper prototype', caption: 'Paper prototype, tested with 5 readers.' } };
export const Square: Story = { args: { ratio: '1/1' } };
export const Wide: Story = { args: { ratio: '16/9', treatment: 'duotone' } };

/** Inside a hover group the image zooms 4% and the GIF fades in. Hover or tab to the box. */
export const InHoverGroup: Story = {
  args: { src: scrivenStill, motion: scrivenMotion, alt: 'Scriven 2026 vendor floor plan app' },
  decorators: [
    (Story) => (
      <a href="/work/scriven/" data-hover-group="" style={{ display: 'block' }}>
        <Story />
      </a>
    ),
  ],
};
