import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Badge, Li, SegmentedControl, Ul } from '@/index';

const OPTIONS = [
  { label: 'Chart', value: 'chart' },
  { label: 'Map', value: 'map' },
  { label: 'Table', value: 'table' },
];

const meta = {
  title: 'Components/Segmented Control',
  component: SegmentedControl,
  tags: ['autodocs'],
  args: { 'aria-label': 'View', options: OPTIONS, defaultValue: 'chart', onValueChange: fn() },
} satisfies Meta<typeof SegmentedControl>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `light` where the dark border and the filled colour of `normal` stand out too much. */
export const Light: Story = {
  args: { variant: 'light' },
};

/** Use `disabled` on an option that exists but has nothing to show now. */
export const DisabledOption: Story = {
  args: {
    'aria-label': 'Level of detail',
    options: [
      { label: 'Country', value: 'country' },
      { label: 'Province', value: 'province' },
      { label: 'District (no data)', value: 'district', disabled: true },
    ],
    defaultValue: 'country',
  },
};

const COUNTRIES = ['Kenya', 'Nepal', 'Peru'];

/** Use `value` with `onValueChange` to change the view next to the control. */
export const SwitchView: Story = {
  render: function Render() {
    const [view, setView] = useState('list');
    return (
      <div className='flex flex-col items-start gap-4'>
        <SegmentedControl
          aria-label='View'
          options={[
            { label: 'List', value: 'list' },
            { label: 'Tags', value: 'tags' },
          ]}
          value={view}
          onValueChange={setView}
        />
        {view === 'list' ? (
          <Ul>
            {COUNTRIES.map((country) => (
              <Li key={country}>{country}</Li>
            ))}
          </Ul>
        ) : (
          <div className='flex gap-2'>
            {COUNTRIES.map((country) => (
              <Badge key={country}>{country}</Badge>
            ))}
          </div>
        )}
      </div>
    );
  },
};
