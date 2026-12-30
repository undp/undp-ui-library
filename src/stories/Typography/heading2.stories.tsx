import type { Meta, StoryObj } from '@storybook/react-vite';
import { H2, P } from '@/index';

const meta = {
  title: 'Typography/Heading 2',
  component: H2,
  tags: ['autodocs'],
  args: { children: 'Our projects' },
} satisfies Meta<typeof H2>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a small `marginBottom` if the text under it belongs close to the title. */
export const WithText: Story = {
  args: { marginBottom: 'xs' },
  render: (args) => (
    <>
      <H2 {...args} />
      <P>See where we work, and what we do with our partners.</P>
    </>
  ),
};
