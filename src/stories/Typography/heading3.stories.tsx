import type { Meta, StoryObj } from '@storybook/react-vite';
import { H2, H3, P } from '@/index';

const meta = {
  title: 'Typography/Heading 3',
  component: H3,
  tags: ['autodocs'],
  args: { children: 'Solar power for rural clinics' },
} satisfies Meta<typeof H3>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Put it under an `H2` for the parts of that section. */
export const InASection: Story = {
  render: (args) => (
    <>
      <H2>Energy</H2>
      <H3 {...args} />
      <P>Clinics stay open at night, and vaccines stay cold.</P>
    </>
  ),
};
