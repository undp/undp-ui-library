import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '@/index';
import { COLOR_GROUPS } from '@/lib/colors';

const COLORS = Object.values(COLOR_GROUPS).flat();

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: COLORS,
      description:
        'Colour of the background, or of the border and the text with `outline`, such as `primary` or `sdg-5`.',
      table: {
        type: { summary: COLORS.map((color) => `"${color}"`).join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
  },
  args: { children: 'Climate' },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use the status colours for the state of an item, and the same colour for the same state on every page. */
export const Status: Story = {
  render: () => (
    <div className='flex flex-wrap gap-2'>
      <Badge color='success'>Finished</Badge>
      <Badge color='info'>In progress</Badge>
      <Badge color='warning'>Delayed</Badge>
      <Badge color='error'>Stopped</Badge>
    </div>
  ),
};

/** Use `outline` for labels that are less important, such as the topics of a story. */
export const Outline: Story = {
  render: () => (
    <div className='flex flex-wrap gap-2'>
      <Badge variant='outline' color='foreground' size='sm'>
        Energy
      </Badge>
      <Badge variant='outline' color='foreground' size='sm'>
        Health
      </Badge>
    </div>
  ),
};
