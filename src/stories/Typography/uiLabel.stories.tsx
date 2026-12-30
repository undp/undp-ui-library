import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input, Label } from '@/index';

const meta = {
  title: 'Typography/UI Label',
  component: Label,
  tags: ['autodocs'],
  args: { children: 'Name of your organization' },
} satisfies Meta<typeof Label>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Give the `Label` the `id` of the field in `htmlFor`, so a click on it goes to the field. */
export const ForAField: Story = {
  args: { htmlFor: 'organization' },
  render: (args) => (
    <div className='flex max-w-sm flex-col gap-2'>
      <Label {...args} />
      <Input id='organization' />
    </div>
  ),
};
