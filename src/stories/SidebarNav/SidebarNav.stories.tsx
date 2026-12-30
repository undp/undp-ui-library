import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { H4, P, Sidebar, SidebarItem } from '@/index';

const PAGES = [
  { value: 'about', title: 'About the project', text: 'Why the project started, and its goals.' },
  { value: 'partners', title: 'Partners', text: 'Who works on the project.' },
  { value: 'documents', title: 'Documents', text: 'Plans and reports to download.' },
];

const ITEMS = PAGES.map(({ value, title }) => (
  <SidebarItem key={value} value={value}>
    {title}
  </SidebarItem>
));

const meta: Meta<typeof Sidebar> = {
  title: 'UI/Sidebar Navigation',
  component: Sidebar,
  subcomponents: { SidebarItem },
  tags: ['autodocs'],
  argTypes: { children: { control: false } },
  args: {
    defaultValue: 'about',
    classNames: { active: 'bg-surface-hard font-bold' },
    onValueChange: fn(),
    children: ITEMS,
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `border` or `noEffect` where a grey block would stand out too much. */
export const Variants: Story = {
  render: () => (
    <div className='grid gap-8 md:grid-cols-3'>
      {(['background', 'border', 'noEffect'] as const).map((variant) => (
        <Sidebar
          key={variant}
          variant={variant}
          defaultValue='about'
          classNames={{ active: 'font-bold' }}
        >
          {ITEMS}
        </Sidebar>
      ))}
    </div>
  ),
};

/** Use `activeValue` with `onValueChange` when the menu changes what the page shows. */
export const ChangesThePage: Story = {
  render: function Render() {
    const [value, setValue] = useState('about');
    const page = PAGES.find((item) => item.value === value);
    return (
      <div className='flex flex-col gap-8 md:flex-row'>
        <div className='md:w-64 md:shrink-0'>
          <Sidebar
            activeValue={value}
            onValueChange={setValue}
            classNames={{ active: 'bg-surface-hard font-bold' }}
          >
            {ITEMS}
          </Sidebar>
        </div>
        <div>
          <H4>{page?.title}</H4>
          <P>{page?.text}</P>
        </div>
      </div>
    );
  },
};
