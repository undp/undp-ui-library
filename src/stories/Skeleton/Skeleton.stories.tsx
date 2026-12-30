import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from '@/index';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  args: { className: 'h-40' },
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use some blocks in the shape of the content, so the page doesn't jump when it loads. The hidden text is for screen readers. */
export const CardThatLoads: Story = {
  render: () => (
    <div role='status' className='flex max-w-sm flex-col gap-3'>
      <span className='sr-only'>Loading the story</span>
      <Skeleton className='h-48' />
      <Skeleton className='h-6 w-3/4' />
      <Skeleton className='h-4' />
      <Skeleton className='h-4 w-1/2' />
    </div>
  ),
};
