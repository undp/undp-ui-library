import type { Meta, StoryObj } from '@storybook/react-vite';
import { Blockquote, Cite } from '@/index';

const meta = {
  title: 'Typography/Blockquote',
  component: Blockquote,
  tags: ['autodocs'],
  args: { children: 'The trees we plant today protect the homes of our children.' },
} satisfies Meta<typeof Blockquote>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Put a `Cite` under it to say who said it. */
export const WithSource: Story = {
  render: (args) => (
    <figure className='m-0 flex flex-col gap-4'>
      <Blockquote {...args} />
      <figcaption>
        <Cite marginBottom='none'>A farmer in Bangladesh</Cite>
      </figcaption>
    </figure>
  ),
};
