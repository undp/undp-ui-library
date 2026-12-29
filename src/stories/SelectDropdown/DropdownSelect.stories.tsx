import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Button, DropdownSelect, Label } from '@/index';

const COUNTRIES = [
  { value: 'KEN', label: 'Kenya' },
  { value: 'NPL', label: 'Nepal' },
  { value: 'PER', label: 'Peru' },
  { value: 'TUN', label: 'Tunisia' },
  { value: 'UKR', label: 'Ukraine' },
];

const meta: Meta<typeof DropdownSelect> = {
  title: 'Components/Dropdown select',
  component: DropdownSelect,
  tags: ['autodocs'],
  args: { inputId: 'country', options: COUNTRIES, onChange: fn() },
  render: (args) => (
    <div className='flex flex-col gap-2'>
      <Label htmlFor={args.inputId}>Country</Label>
      <DropdownSelect {...args} />
    </div>
  ),
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Placeholder text contrast is 3.19:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
};

/** Use `isMulti` when people can choose more than one option, and `maxTagCount` to keep the field small. */
export const MultipleOptions: Story = {
  // The remove button of a selected option is a div with an aria-label but without a role.
  parameters: { a11y: { test: 'todo' } },
  args: {
    inputId: 'countries',
    isMulti: true,
    maxTagCount: 2,
    defaultValue: COUNTRIES.slice(0, 3),
  },
};

const GOALS = [
  {
    label: 'People',
    options: [
      { value: 1, label: 'No poverty' },
      { value: 3, label: 'Good health and well-being' },
      { value: 4, label: 'Quality education' },
    ],
  },
  {
    label: 'Planet',
    options: [
      { value: 13, label: 'Climate action' },
      { value: 14, label: 'Life below water' },
      { value: 15, label: 'Life on land' },
    ],
  },
];

/** Use groups when the options belong to different topics. */
export const Groups: Story = {
  render: () => (
    <div className='flex flex-col gap-2'>
      <Label htmlFor='goal'>Sustainable Development Goal</Label>
      <DropdownSelect inputId='goal' options={GOALS} defaultValue={GOALS[1].options[0]} />
    </div>
  ),
};

/** Use `value` with `onChange` when something else can change the choice too, such as a button that clears all filters. */
export const ClearFilter: Story = {
  render: function Render() {
    const [country, setCountry] = useState<(typeof COUNTRIES)[number] | null>(COUNTRIES[1]);
    return (
      <div className='flex flex-col items-start gap-4'>
        <div className='flex w-full flex-col gap-2'>
          <Label htmlFor='filter-country'>Country</Label>
          <DropdownSelect
            inputId='filter-country'
            isMulti={false}
            isClearable
            options={COUNTRIES}
            value={country}
            onChange={setCountry}
          />
        </div>
        <Button variant='outline' endIcon='none' onClick={() => setCountry(null)}>
          Clear all filters
        </Button>
      </div>
    );
  },
};
