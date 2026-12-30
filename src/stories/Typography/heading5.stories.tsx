import type { Meta, StoryObj } from '@storybook/react-vite';
import { H4, H5, P } from '@/index';

const meta = {
  title: 'Typography/Heading 5',
  component: H5,
  tags: ['autodocs'],
  args: { children: 'Papers you need' },
} satisfies Meta<typeof H5>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Put it under an `H4`. Use `weight='bold'` if it looks too much like the text. */
export const InASection: Story = {
  args: { weight: 'bold' },
  render: (args) => (
    <>
      <H4>How to apply</H4>
      <H5 {...args} />
      <P>Your registration, and a copy of your plan.</P>
    </>
  ),
};
