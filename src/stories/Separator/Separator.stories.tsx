import type { Meta, StoryObj } from '@storybook/react-vite';
import { A, P, Separator } from '@/index';

const meta = {
  title: 'Components/Separator',
  component: Separator,
  tags: ['autodocs'],
} satisfies Meta<typeof Separator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a `vertical` line between items in a row. The row needs `flex`. */
export const Vertical: Story = {
  args: { orientation: 'vertical', color: 'foreground', decorative: true },
  render: (args) => (
    <div className='flex gap-4'>
      <A href='https://www.undp.org/'>About us</A>
      <Separator {...args} />
      <A href='https://www.undp.org/'>Our work</A>
      <Separator {...args} />
      <A href='https://www.undp.org/'>Contact</A>
    </div>
  ),
};

/** Use a thicker line in a stronger colour where a new part of the page starts. */
export const BetweenParts: Story = {
  args: { thickness: 'md', color: 'primary' },
  render: (args) => (
    <>
      <P>We plant new trees with the people who live on the coast.</P>
      <Separator {...args} />
      <P className='mt-5'>Do you want to help? Write to the office in your country.</P>
    </>
  ),
};
