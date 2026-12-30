import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { A, Button, ErrorState } from '@/index';

const meta = {
  title: 'Components/Error State',
  component: ErrorState,
  tags: ['autodocs'],
} satisfies Meta<typeof ErrorState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Say what went wrong, and give people a button if they can try again. */
export const WithButton: Story = {
  args: {
    description: 'We could not load the map. Check your internet connection.',
    className: 'h-80',
    actionButton: (
      <Button size='sm' variant='outline' onClick={fn()}>
        Try again
      </Button>
    ),
  },
};

/** Use `children` for more help, such as a link to the same data in another place. */
export const WithMoreHelp: Story = {
  args: {
    description: 'We could not load the chart.',
    backgroundColor: 'background',
    children: (
      <A href='https://data.undp.org/' className='text-sm'>
        See the data on our data site
      </A>
    ),
  },
};
