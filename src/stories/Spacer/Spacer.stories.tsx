import type { Meta, StoryObj } from '@storybook/react-vite';
import { H4, P, Spacer } from '@/index';

const meta = {
  title: 'Components/Spacer',
  component: Spacer,
  tags: ['autodocs'],
  render: (args) => (
    <>
      <P marginBottom='none'>We work with local governments in every region.</P>
      <Spacer {...args} />
      <H4 marginBottom='none'>Find your country office</H4>
    </>
  ),
} satisfies Meta<typeof Spacer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a larger `size` between two parts of a page. */
export const BetweenParts: Story = { args: { size: '8xl' } };
