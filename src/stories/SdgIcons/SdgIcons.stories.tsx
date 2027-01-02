import type { Meta, StoryObj } from '@storybook/react-vite';
import { P, SDGIcons } from '@/index';

const GOALS = [
  { sdg: 3, name: 'Good health and well-being' },
  { sdg: 7, name: 'Affordable and clean energy' },
  { sdg: 13, name: 'Climate action' },
] as const;

const meta: Meta<typeof SDGIcons> = {
  title: 'Icons/SDGs',
  component: SDGIcons,
  tags: ['autodocs'],
  args: { sdg: 1, size: 100, hasBackground: true },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `hasBackground={false}` for a small or quiet icon, such as one next to a text. */
export const WithoutBackground: Story = {
  args: { sdg: 13, hasBackground: false },
};

/** Write the name of each goal under its icon, because the icon only gives screen readers the number. */
export const GoalsOfAProject: Story = {
  render: (args) => (
    <ul className='m-0 flex list-none flex-wrap gap-6 p-0'>
      {GOALS.map(({ sdg, name }) => (
        <li key={sdg} className='flex w-28 flex-col gap-2'>
          <SDGIcons {...args} sdg={sdg} size={112} />
          <P size='sm' marginBottom='none'>
            {name}
          </P>
        </li>
      ))}
    </ul>
  ),
};
