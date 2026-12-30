import type { Meta, StoryObj } from '@storybook/react-vite';
import { H1 } from '@/index';

const meta = {
  title: 'Typography/Heading 1',
  component: H1,
  tags: ['autodocs'],
  args: { children: 'Climate action' },
} satisfies Meta<typeof H1>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `size='sm'` for a long title, so it takes fewer lines. */
export const LongTitle: Story = {
  args: { size: 'sm', children: 'How cities prepare for hotter summers and stronger storms' },
};
