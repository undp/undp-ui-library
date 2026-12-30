import type { Meta, StoryObj } from '@storybook/react-vite';
import { H4, P, SDGBorder } from '@/index';

const meta = {
  title: 'UI/SDG Border',
  component: SDGBorder,
  tags: ['autodocs'],
} satisfies Meta<typeof SDGBorder>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `sdgList` for a project that works on some of the goals. Also write the goals as text. */
export const SomeGoals: Story = {
  args: { sdgList: [3, 7, 13], classNames: { bar: 'h-2' } },
  render: (args) => (
    <div className='max-w-md bg-surface'>
      <SDGBorder {...args} />
      <div className='p-6'>
        <H4 marginBottom='xs'>Solar power for rural clinics</H4>
        <P marginBottom='none'>
          Works on goal 3 (health), goal 7 (clean energy) and goal 13 (climate action).
        </P>
      </div>
    </div>
  ),
};
