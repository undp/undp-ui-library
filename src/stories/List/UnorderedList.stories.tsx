import type { Meta, StoryObj } from '@storybook/react-vite';
import { Li, Ul } from '@/index';

const meta = {
  title: 'Components/Lists/Unordered',
  component: Ul,
  subcomponents: { Li },
  tags: ['autodocs'],
  args: { 'aria-label': 'What to bring' },
  render: (args) => (
    <Ul {...args}>
      <Li>Your passport or another identity card</Li>
      <Li>The letter of your partner organization</Li>
      <Li>A copy of your plan</Li>
    </Ul>
  ),
} satisfies Meta<typeof Ul>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Put a list in an `Li` for details about one item. */
export const Nested: Story = {
  render: (args) => (
    <Ul {...args}>
      <Li>
        Papers
        <Ul aria-label='Papers' className='mt-3'>
          <Li>Your passport</Li>
          <Li className='mb-0'>A copy of your plan</Li>
        </Ul>
      </Li>
      <Li>Questions for the team</Li>
    </Ul>
  ),
};
