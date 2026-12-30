import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, P } from '@/index';

const VARIANTS = ['primary', 'secondary', 'tertiary', 'quaternary'] as const;

const QUESTIONS = [
  {
    value: 'who',
    title: 'Who can apply for a grant?',
    text: 'Community groups that work on nature and climate.',
  },
  {
    value: 'how',
    title: 'How do I apply?',
    text: 'Send the form with a short plan to the country office. You can write it in English, French or Spanish.',
  },
  {
    value: 'when',
    title: 'When do I get an answer?',
    text: 'The country office tells you when you send the form.',
  },
];

const ITEMS = QUESTIONS.map(({ value, title, text }) => (
  <AccordionItem key={value} value={value}>
    <AccordionTrigger>{title}</AccordionTrigger>
    <AccordionContent>{text}</AccordionContent>
  </AccordionItem>
));

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  subcomponents: { AccordionItem, AccordionTrigger, AccordionContent },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'inline-radio',
      options: ['single', 'multiple'],
      description: 'Lets people open one item at a time, or any number of items.',
    },
    collapsible: {
      control: 'boolean',
      description: "Lets people close the open item. Only for `type='single'`.",
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    children: { control: false },
  },
  args: { type: 'single', collapsible: true, children: ITEMS },
} satisfies Meta<typeof Accordion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `primary` for questions that stand on their own, and the others inside other content or where there is little space. */
export const Variants: Story = {
  render: () => (
    <div className='grid gap-12 lg:grid-cols-2'>
      {VARIANTS.map((variant) => (
        <div key={variant}>
          <P size='sm'>{variant}</P>
          <Accordion type='single' collapsible variant={variant}>
            {ITEMS}
          </Accordion>
        </div>
      ))}
    </div>
  ),
};

/** Use `type='multiple'` when people want to compare the items, and `defaultValue` to open the most important ones. */
export const MultipleOpen: Story = {
  render: () => (
    <Accordion type='multiple' defaultValue={['who', 'how']}>
      {ITEMS}
    </Accordion>
  ),
};

/** Use `reverse` with the `tertiary` or `quaternary` variant on a dark background. */
export const OnDarkBackground: Story = {
  args: { variant: 'tertiary', reverse: true, color: 'background', defaultValue: 'who' },
  render: (args) => (
    <div className='bg-foreground p-8'>
      <Accordion {...args} />
    </div>
  ),
};
