import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Label, P, Switch } from '@/index';
import { colorGroups } from '@/lib/colors';

const { brand, status, accent, sdg, categorical } = colorGroups;
const COLORS = ['foreground', ...brand, ...status, ...accent, ...sdg, ...categorical];

const meta = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: COLORS,
      description: 'Background when the switch is on, such as `primary`, `success` or `sdg-5`.',
      table: {
        type: { summary: COLORS.map((color) => `"${color}"`).join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
  },
  args: { 'aria-label': 'Email notifications', onCheckedChange: fn() },
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: { a11y: { test: 'todo' } },
};

/** Use a `Label` next to the switch, so that people can see what it changes and can also click the text. */
export const WithLabel: Story = {
  render: () => (
    <div className='flex flex-col gap-4'>
      <div className='flex items-center gap-4'>
        <Switch id='newsletter' defaultChecked />
        <Label htmlFor='newsletter'>Monthly newsletter</Label>
      </div>
      <div className='flex items-center gap-4'>
        <Switch id='security' defaultChecked disabled />
        <Label htmlFor='security'>Security messages (always on)</Label>
      </div>
    </div>
  ),
};

/** Use `showValue` with your own words when on and off don't say enough. */
export const ShowValue: Story = {
  args: { 'aria-label': 'Public project page', showValue: true, values: ['Public', 'Private'] },
};

/** Use `checked` with `onCheckedChange` when the switch changes something on the page. */
export const ChangesThePage: Story = {
  render: function Render() {
    const [showSource, setShowSource] = useState(true);
    return (
      <div className='flex flex-col gap-4'>
        <div className='flex items-center gap-4'>
          <Switch id='source' size='sm' checked={showSource} onCheckedChange={setShowSource} />
          <Label htmlFor='source'>Show the source</Label>
        </div>
        <P marginBottom='none'>
          The Human Development Index combines health, education and standard of living.
        </P>
        {showSource && (
          <P size='sm' marginBottom='none'>
            Source: Human Development Report Office
          </P>
        )}
      </div>
    );
  },
};
