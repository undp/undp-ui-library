import type { Meta, StoryObj } from '@storybook/react-vite';
import { A, P } from '@/index';

const meta = {
  title: 'Typography/Hyperlink',
  component: A,
  tags: ['autodocs'],
  args: { href: 'https://www.undp.org/', children: 'Read more about our work' },
} satisfies Meta<typeof A>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use it for a link in a text. Write what people find there, and not "click here". */
export const InAText: Story = {
  render: (args) => (
    <P>
      Do you want to know what we do in your country? <A {...args}>Find your country office</A>, or
      write to us.
    </P>
  ),
};

/** Use another `variant` if the red line looks like an error, or is hard to see on the background. */
export const LineColors: Story = {
  render: (args) => (
    <div className='flex flex-wrap gap-6'>
      <A {...args} variant='primary'>
        Our work
      </A>
      <A {...args} variant='secondary'>
        Our stories
      </A>
      <A {...args} variant='foreground'>
        Our data
      </A>
    </div>
  ),
};
