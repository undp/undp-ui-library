import type { Meta, StoryObj } from '@storybook/react-vite';
import { A, Arrow1, Arrow2, Download, ExternalLink } from '@/index';

const meta = {
  title: 'Icons/Animated Icons',
  component: Arrow1,
  subcomponents: { Arrow2, Download, ExternalLink },
  tags: ['autodocs'],
} satisfies Meta<typeof Arrow1>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Point at an icon to see how it moves. `Arrow2` only moves if you point at its parent with the class `group`. */
export const AllIcons: Story = {
  render: () => (
    <div className='flex flex-wrap items-center gap-10'>
      <Arrow1 />
      <div className='group'>
        <Arrow2 />
      </div>
      <Download />
      <ExternalLink />
    </div>
  ),
};

/** Give your own link the class `group`, so the icon moves when people hover over the text. Hide the icon from screen readers. */
export const InALink: Story = {
  render: () => (
    <A href='https://www.undp.org/' className='group inline-flex items-center gap-3'>
      Read the story
      <span aria-hidden='true'>
        <Arrow1 />
      </span>
    </A>
  ),
};
