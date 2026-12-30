import type { Meta, StoryObj } from '@storybook/react-vite';
import { Container, H4, P } from '@/index';

const meta = {
  title: 'Components/Container',
  component: Container,
  tags: ['autodocs'],
  args: { backgroundColor: 'surface' },
  render: (args) => (
    <Container {...args}>
      <H4>Before you apply</H4>
      <P marginBottom='none'>Read the rules of the fund, and ask a partner for a letter.</P>
    </Container>
  ),
} satisfies Meta<typeof Container>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `layout='flex'` with a `gap` to put boxes next to each other. They go to a new line if there is no space. */
export const Flex: Story = {
  args: { layout: 'flex', gap: 'base', backgroundColor: 'transparent', padding: 'none' },
  render: (args) => (
    <Container {...args}>
      <Container backgroundColor='surface' className='flex-1'>
        <H4>For cities</H4>
        <P marginBottom='none'>Plans for parks, shade and cool places.</P>
      </Container>
      <Container backgroundColor='surface' className='flex-1'>
        <H4>For schools</H4>
        <P marginBottom='none'>Lessons about heat and health.</P>
      </Container>
    </Container>
  ),
};

/** Use an object for `width` so that the box takes the full width on a phone, and only a part of it on a larger screen. */
export const ResponsiveWidth: Story = {
  args: { width: { base: 'full', md: 'lg', xl: 'base' } },
};
