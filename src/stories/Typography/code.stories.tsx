import type { Meta, StoryObj } from '@storybook/react-vite';
import { Code, P } from '@/index';

const meta = {
  title: 'Typography/Code text',
  component: Code,
  tags: ['autodocs'],
  args: { children: 'npm install @undp/design-system-react' },
} satisfies Meta<typeof Code>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use it in a sentence for a file name or a value that people type. */
export const InASentence: Story = {
  render: () => (
    <P>
      Save your data as <Code>projects.csv</Code>, and use <Code>YYYY-MM-DD</Code> for the dates.
    </P>
  ),
};
