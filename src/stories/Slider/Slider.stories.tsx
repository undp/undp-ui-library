import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { P, SliderUI } from '@/index';

const meta = {
  title: 'Components/Slider',
  component: SliderUI,
  tags: ['autodocs'],
  argTypes: { range: { control: 'boolean' } },
  args: {
    ariaLabelForHandle: 'Opacity of the map layer in percent',
    defaultValue: 40,
    onChange: fn(),
    onChangeComplete: fn(),
  },
} satisfies Meta<typeof SliderUI>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  parameters: { a11y: { test: 'todo' } },
};

/** Use `marks` and `step` when people can only choose a few numbers. `step={null}` allows only the marks. */
export const WithMarks: Story = {
  // The contrast of the marks after the handle is 2.84:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
  args: {
    ariaLabelForHandle: 'Year',
    min: 2015,
    max: 2030,
    step: null,
    marks: { 2015: '2015', 2020: '2020', 2025: '2025', 2030: '2030' },
    defaultValue: 2020,
  },
};

/** Use `disabled` when the number can't be changed now. */
export const Disabled: Story = {
  args: { disabled: true },
};

/** Use `range` with `value` and `onChange` to filter between a lowest and a highest number. */
export const YearRange: Story = {
  render: function Render() {
    const [years, setYears] = useState([2005, 2020]);
    return (
      <div className='flex flex-col gap-2'>
        <SliderUI
          range
          showHandleValue
          min={1990}
          max={2025}
          ariaLabelForHandle={['First year', 'Last year']}
          value={years}
          onChange={(next) => setYears([next].flat())}
        />
        <P marginBottom='none'>
          Showing data from {years[0]} to {years[1]}
        </P>
      </div>
    );
  },
};
