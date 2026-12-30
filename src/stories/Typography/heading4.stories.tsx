import type { Meta, StoryObj } from '@storybook/react-vite';
import { H3, H4, P } from '@/index';

const meta = {
  title: 'Typography/Heading 4',
  component: H4,
  tags: ['autodocs'],
  args: { children: 'Who can apply' },
} satisfies Meta<typeof H4>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Put it under an `H3`, such as for the steps of a long explanation. */
export const InASection: Story = {
  render: (args) => (
    <>
      <H3>Apply for a grant</H3>
      <H4 {...args} />
      <P>Local organizations that work on climate, energy or health.</P>
    </>
  ),
};
