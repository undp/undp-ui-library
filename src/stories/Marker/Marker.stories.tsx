import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserPlus } from 'lucide-react';
import { Bubble, BubbleContent, Marker, MarkerContent, MarkerIcon } from '@/index';

const meta = {
  title: 'Components/Marker',
  component: Marker,
  subcomponents: { MarkerIcon, MarkerContent },
  tags: ['autodocs'],
  argTypes: { asChild: { control: false } },
  parameters: { a11y: { test: 'todo' } },
  render: (args) => (
    <Marker {...args}>
      <MarkerIcon>
        <UserPlus />
      </MarkerIcon>
      <MarkerContent>Amina Kamau joined the conversation</MarkerContent>
    </Marker>
  ),
} satisfies Meta<typeof Marker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `separator` for a new day or a new topic between messages. */
export const BetweenMessages: Story = {
  render: () => (
    <div className='flex flex-col gap-4'>
      <Bubble color='surface'>
        <BubbleContent>See you tomorrow.</BubbleContent>
      </Bubble>
      <Marker variant='separator'>
        <MarkerContent>Tuesday</MarkerContent>
      </Marker>
      <Bubble color='surface'>
        <BubbleContent>Good morning! The boats are ready.</BubbleContent>
      </Bubble>
    </div>
  ),
};

/** Use `asChild` with a link when the note opens something. */
export const AsLink: Story = {
  render: () => (
    <Marker asChild variant='border'>
      <a href='#plan'>
        <MarkerContent>Amina Kamau changed the plan</MarkerContent>
      </a>
    </Marker>
  ),
};
