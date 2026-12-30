import type { Meta, StoryObj } from '@storybook/react-vite';
import { Metric, P } from '@/index';

const meta = {
  title: 'Typography/Metric',
  component: Metric,
  tags: ['autodocs'],
  args: { children: '170' },
} satisfies Meta<typeof Metric>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `color='reverse'` with `hoverColor='reverse'` on a dark background. */
export const OnADarkBackground: Story = {
  args: { color: 'reverse', hoverColor: 'reverse', marginBottom: 'none' },
  render: (args) => (
    <div className='bg-foreground p-6'>
      <Metric {...args} />
    </div>
  ),
};

/** Use `hoverColor='none'` if the number is only text, so it doesn't look like a link. */
export const WithoutHover: Story = {
  args: { hoverColor: 'none', size: 'sm', marginBottom: 'xs', children: '120' },
  render: (args) => (
    <>
      <Metric {...args} />
      <P>Example: clinics with electricity all day</P>
    </>
  ),
};
