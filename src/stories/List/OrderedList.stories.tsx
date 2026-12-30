import type { Meta, StoryObj } from '@storybook/react-vite';
import { Li, Ol } from '@/index';

const meta = {
  title: 'Components/Lists/Ordered',
  component: Ol,
  subcomponents: { Li },
  tags: ['autodocs'],
  args: { 'aria-label': 'How to apply' },
  render: (args) => (
    <Ol {...args}>
      <Li>Read the rules of the fund.</Li>
      <Li>Write a short plan with your partners.</Li>
      <Li>Send the plan to the country office.</Li>
    </Ol>
  ),
} satisfies Meta<typeof Ol>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
