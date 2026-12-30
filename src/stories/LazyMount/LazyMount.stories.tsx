import type { Meta, StoryObj } from '@storybook/react-vite';
import { LazyMount, P, Skeleton } from '@/index';

const IMAGE = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f';

const meta = {
  title: 'Components/Lazy Mount',
  component: LazyMount,
  tags: ['autodocs'],
  argTypes: { children: { control: false } },
  args: { children: <P>This text loads when it is near the screen.</P> },
} satisfies Meta<typeof LazyMount>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use it for a slow part that is low on the page. Scroll down in the box: the image only loads when you get near it. */
export const LowOnThePage: Story = {
  args: {
    offset: 0,
    className: 'h-64',
    placeholder: <Skeleton backgroundColor='surface-lg' />,
    children: <img src={IMAGE} alt='' className='h-64 w-full object-cover' />,
  },
  render: (args) => (
    <section
      // biome-ignore lint/a11y/noNoninteractiveTabindex: people scroll it with the keyboard
      tabIndex={0}
      aria-label='Story about cities'
      className='h-72 overflow-auto border border-stroke p-4'
    >
      <P className='mb-80'>Cities prepare for hotter summers. Scroll down to see how.</P>
      <LazyMount {...args} />
    </section>
  ),
};
