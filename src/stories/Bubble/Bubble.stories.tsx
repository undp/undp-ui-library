import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from '@/index';
import { COLOR_GROUPS } from '@/lib/colors';

const COLORS = Object.values(COLOR_GROUPS)
  .flat()
  .filter((color) => color !== 'background');

const meta = {
  title: 'Components/Bubble',
  component: Bubble,
  subcomponents: { BubbleContent, BubbleGroup, BubbleReactions },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: COLORS,
      description:
        'Colour of the background, or of the border and the text with `outline`, such as `primary` or `sdg-5`.',
      table: {
        type: { summary: COLORS.map((color) => `"${color}"`).join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
  },
  render: (args) => (
    <Bubble {...args}>
      <BubbleContent>The workshop starts at nine.</BubbleContent>
    </Bubble>
  ),
} satisfies Meta<typeof Bubble>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a quiet colour with `start` for other people, and a strong one with `end` for the user. */
export const BothSides: Story = {
  render: () => (
    <BubbleGroup>
      <Bubble color='surface'>
        <BubbleContent>Can you send me the plan?</BubbleContent>
      </Bubble>
      <Bubble align='end'>
        <BubbleContent>Yes, you will have it today.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
};

/** Use `asChild` with a button for answers that people can choose, such as in a chat with an assistant. */
export const Answers: Story = {
  render: () => (
    <BubbleGroup role='group' aria-label='Choose a question'>
      <Bubble variant='outline'>
        <BubbleContent asChild>
          <button type='button' onClick={fn()}>
            How do I apply for the fund?
          </button>
        </BubbleContent>
      </Bubble>
      <Bubble variant='outline'>
        <BubbleContent asChild>
          <button type='button' onClick={fn()}>
            Who can I ask for help?
          </button>
        </BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
};

/** Use `BubbleReactions` for a quick answer to a message. Give an emoji a name for screen readers. */
export const WithReactions: Story = {
  render: (args) => (
    <div className='pb-6'>
      <Bubble {...args} color='surface'>
        <BubbleContent>All the seeds have arrived at the village!</BubbleContent>
        <BubbleReactions>
          <span role='img' aria-label='2 people clap'>
            👏
          </span>
          2
        </BubbleReactions>
      </Bubble>
    </div>
  ),
};
