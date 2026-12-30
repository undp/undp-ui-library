import type { Meta, StoryObj } from '@storybook/react-vite';
import { H5, H6, P } from '@/index';

const meta = {
  title: 'Typography/Heading 6',
  component: H6,
  tags: ['autodocs'],
  args: { children: 'Contact' },
} satisfies Meta<typeof H6>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Put it under an `H5`, for the smallest parts of a page. */
export const InASection: Story = {
  render: (args) => (
    <>
      <H5>Country office</H5>
      <H6 {...args} />
      <P>Send your questions to the team in your country.</P>
    </>
  ),
};
