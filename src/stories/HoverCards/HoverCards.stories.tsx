import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/index';

const meta = {
  title: 'Components/Hover card',
  component: HoverCard,
  subcomponents: { HoverCardTrigger, HoverCardContent },
  tags: ['autodocs'],
  argTypes: { children: { control: false } },
  args: {
    onOpenChange: fn(),
  },
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger href='https://hdr.undp.org/' className='underline'>
        Human Development Report
      </HoverCardTrigger>
      <HoverCardContent align='start'>
        A report by UNDP about how people live, and what they can do and be.
      </HoverCardContent>
    </HoverCard>
  ),
} satisfies Meta<typeof HoverCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use it for a link in a text, so that people know what they will find before they leave the page. */
export const InText: Story = {
  render: () => (
    <div className='text-content-primary'>
      The country offices work towards the{' '}
      <HoverCard openDelay={200}>
        <HoverCardTrigger href='https://sdgs.un.org/goals' className='underline'>
          Sustainable Development Goals
        </HoverCardTrigger>
        <HoverCardContent className='border border-stroke'>
          17 goals that all countries in the United Nations agreed on in 2015.
        </HoverCardContent>
      </HoverCard>{' '}
      with governments and communities.
    </div>
  ),
};
