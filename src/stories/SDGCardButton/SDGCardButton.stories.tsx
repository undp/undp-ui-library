import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { SDGCardButton } from '@/index';

const meta = {
  title: 'Components/SDGCardButton',
  component: SDGCardButton,
  parameters: { a11y: { test: 'todo' } },
  tags: ['autodocs'],
  args: { index: 1, text: 'No poverty', onClick: fn() },
} satisfies Meta<typeof SDGCardButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Give each goal its own colour for a list where people choose a goal. */
export const ListOfGoals: Story = {
  render: (args) => (
    <div className='flex flex-col gap-2'>
      <SDGCardButton {...args} index={5} text='Gender equality' backgroundColor='var(--sdg-5)' />
      <SDGCardButton {...args} index={13} text='Climate action' backgroundColor='var(--sdg-13)' />
      <SDGCardButton
        {...args}
        index={16}
        text='Peace, justice and strong institutions'
        backgroundColor='var(--sdg-16)'
      />
    </div>
  ),
};

/** Use a dark `textColor` on a light `backgroundColor`. */
export const DarkText: Story = {
  args: {
    index: 7,
    text: 'Affordable and clean energy',
    backgroundColor: 'var(--sdg-7)',
    textColor: 'var(--content-primary)',
  },
};
