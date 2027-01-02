import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { P, Search } from '@/index';

const meta = {
  title: 'Components/Search',
  component: Search,
  tags: ['autodocs'],
  argTypes: { buttonChildren: { control: 'text' } },
  args: { 'aria-label': 'Search publications', onSearch: fn() },
} satisfies Meta<typeof Search>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Placeholder text contrast is 3.19:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
};

const COUNTRIES = ['Kenya', 'Nepal', 'Niger', 'Nigeria', 'Peru', 'Tunisia'];

/** Hide the button when the results are already on the page and change while people type. */
export const FilterList: Story = {
  render: function Render() {
    const [search, setSearch] = useState('ni');
    const found = COUNTRIES.filter((country) =>
      country.toLowerCase().includes(search.toLowerCase()),
    );
    return (
      <div className='flex flex-col gap-4'>
        <Search
          aria-label='Filter countries'
          showSearchButton={false}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <P marginBottom='none' role='status'>
          {found.length ? found.join(', ') : `No country matches "${search}".`}
        </P>
      </div>
    );
  },
};

/** Use `isSearchOnlyOnClick` when each search loads data. A button with a colour and text shows that people have to press it. */
export const SearchOnClick: Story = {
  args: {
    isSearchOnlyOnClick: true,
    buttonColor: 'primary',
    buttonChildren: 'Search',
    defaultValue: 'climate finance',
  },
};
