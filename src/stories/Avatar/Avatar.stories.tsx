import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/index';

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  subcomponents: { AvatarImage, AvatarFallback, AvatarBadge, AvatarGroup, AvatarGroupCount },
  tags: ['autodocs'],
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src='https://i.pravatar.cc/150?img=12' alt='Sam Rivera' />
      <AvatarFallback>SR</AvatarFallback>
    </Avatar>
  ),
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use only an `AvatarFallback` for a person without a picture. Write the full name next to it, because initials are not clear on their own. */
export const Initials: Story = {
  render: (args) => (
    <div className='flex items-center gap-2'>
      <Avatar {...args}>
        <AvatarFallback color='primary'>AK</AvatarFallback>
      </Avatar>
      Amina Kamau
    </div>
  ),
};

/** Use an `AvatarBadge` to show if a person can answer now, such as in a chat. */
export const WithStatus: Story = {
  args: { size: 'lg' },
  render: (args) => (
    <div className='flex gap-4'>
      <Avatar {...args}>
        <AvatarImage src='https://i.pravatar.cc/150?img=12' alt='Sam Rivera' />
        <AvatarFallback>SR</AvatarFallback>
        <AvatarBadge>
          <span className='sr-only'>Available</span>
        </AvatarBadge>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback>AK</AvatarFallback>
        <AvatarBadge status='busy'>
          <span className='sr-only'>Busy</span>
        </AvatarBadge>
      </Avatar>
    </div>
  ),
};

/** Use an `AvatarGroup` for the members of a team. Give it a name for screen readers with `role` and `aria-label`. */
export const Group: Story = {
  render: (args) => (
    <AvatarGroup role='group' aria-label='Project team: Sam Rivera, Amina Kamau and 3 others'>
      <Avatar {...args}>
        <AvatarImage src='https://i.pravatar.cc/150?img=12' alt='' />
        <AvatarFallback>SR</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback color='secondary'>AK</AvatarFallback>
      </Avatar>
      <AvatarGroupCount className='text-content-primary'>+3</AvatarGroupCount>
    </AvatarGroup>
  ),
};
