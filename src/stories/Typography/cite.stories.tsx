import type { Meta, StoryObj } from '@storybook/react-vite';
import { Cite, P } from '@/index';

const meta = {
  title: 'Typography/Cite',
  component: Cite,
  tags: ['autodocs'],
  args: { children: 'Human Development Report' },
} satisfies Meta<typeof Cite>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Put it under a text to show where a fact comes from. */
export const UnderAText: Story = {
  render: (args) => (
    <>
      <P marginBottom='xs'>Human development is about giving people more freedom to live well.</P>
      <Cite {...args} />
    </>
  ),
};
