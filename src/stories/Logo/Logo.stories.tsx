import type { Meta, StoryObj } from '@storybook/react-vite';
import { UNDPLogo } from '@/index';

const meta: Meta<typeof UNDPLogo> = {
  title: 'Icons/Logo',
  component: UNDPLogo,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use the `white` logo on a dark background or a photo. */
export const OnADarkBackground: Story = {
  args: { variant: 'white' },
  render: (args) => (
    <div className='w-fit bg-blue-600 p-6'>
      <UNDPLogo {...args} />
    </div>
  ),
};

/** Use `locale` on a page in French or Spanish. Then also give the `alt` in that language. */
export const OtherLanguages: Story = {
  args: { locale: 'fr', alt: 'Logo du PNUD' },
};
