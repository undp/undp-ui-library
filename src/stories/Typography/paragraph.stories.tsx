import type { Meta, StoryObj } from '@storybook/react-vite';
import { P } from '@/index';

const meta = {
  title: 'Typography/Paragraph',
  component: P,
  tags: ['autodocs'],
  args: {
    children:
      'Mangroves protect the coast against storms, and give fish a place to grow. We plant new trees with the people who live there.',
  },
} satisfies Meta<typeof P>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `base-responsive` for the text of a page, `base` for text in a tool or a small card, and `sm` or `xs` for notes. */
export const Sizes: Story = {
  render: () => (
    <>
      <P size='base-responsive'>We plant new trees with the people who live there.</P>
      <P size='base'>We plant new trees with the people who live there.</P>
      <P size='sm'>We plant new trees with the people who live there.</P>
      <P size='xs'>We plant new trees with the people who live there.</P>
    </>
  ),
};

/** Use `center` for a short text on its own, such as in an empty list. Leave longer texts at the `start`. */
export const Centered: Story = {
  args: { alignment: 'center', children: 'You have no saved projects yet.' },
};
