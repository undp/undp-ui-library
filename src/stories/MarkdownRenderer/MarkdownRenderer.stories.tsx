import type { Meta, StoryObj } from '@storybook/react-vite';
import { A, MarkdownRenderer } from '@/index';

const TEXT = `## Mangrove restoration

Mangroves protect the coast against storms, and give fish **a place to grow**. Read more in [our stories](https://www.undp.org/).

### What the project does

- Grows young trees with the villages
- Trains people who look after the forest
- Shares *maps and data*

### How to join

1. Read the rules of the fund.
2. Send your plan to the country office.

> The trees we plant today protect the homes of our children.

| Example | Trees |
| ------- | ----- |
| North   | 250   |
| South   | 420   |

___

\`\`\`js
const total = 250 + 420;
\`\`\`
`;

const meta = {
  title: 'Components/Markdown Renderer',
  component: MarkdownRenderer,
  tags: ['autodocs'],
  argTypes: { text: { control: 'text' }, components: { control: false } },
  args: { text: TEXT },
} satisfies Meta<typeof MarkdownRenderer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `classNames` to change the look of some elements, such as smaller lists in a chat. */
export const ClassNames: Story = {
  args: {
    text: 'You need two papers:\n\n- Your passport\n- A copy of your plan',
    classNames: { li: 'mb-1', p: 'font-bold' },
  },
};

/** Use `components` when an element needs to work in another way, such as links that open in a new tab. */
export const OwnComponents: Story = {
  args: {
    text: 'Read the [rules of the fund](https://www.undp.org/) before you apply.',
    components: {
      a: ({ href, children }) => (
        <A href={href} target='_blank' rel='noreferrer'>
          {children}
        </A>
      ),
    },
  },
};
