import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Button, Checkbox, P } from '@/index';
import { COLOR_GROUPS } from '@/lib/colors';

const { brand, status, accent, sdg, categorical } = COLOR_GROUPS;
const COLORS = ['surface', 'foreground', ...brand, ...status, ...accent, ...sdg, ...categorical];

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: COLORS,
      description: 'Colour of the border and the tick, such as `primary`, `error` or `sdg-5`.',
      table: {
        type: { summary: COLORS.map((color) => `"${color}"`).join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
    checked: { control: 'inline-radio', options: [false, true, 'indeterminate'] },
    defaultChecked: { control: false },
  },
  args: { label: 'Send me the monthly newsletter', onCheckedChange: fn() },
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `disabled` for an option that people can see but not change, and say why in the label. */
export const Disabled: Story = {
  render: () => (
    <div className='flex flex-col gap-2'>
      <Checkbox disabled label='Offline access (not available in your region)' />
      <Checkbox disabled defaultChecked label='Essential cookies (always on)' />
    </div>
  ),
};

const COUNTRIES = ['Kenya', 'Nepal', 'Peru'];

/** Use `indeterminate` for a checkbox that selects a whole list, while only some items are selected. */
export const SelectAll: Story = {
  render: function Render() {
    const [selected, setSelected] = useState(['Kenya']);
    const isAllSelected = selected.length === COUNTRIES.length;
    return (
      <div className='flex flex-col gap-2'>
        <Checkbox
          label='All countries'
          checked={isAllSelected || (selected.length > 0 && 'indeterminate')}
          onCheckedChange={() => setSelected(isAllSelected ? [] : COUNTRIES)}
        />
        {COUNTRIES.map((country) => (
          <Checkbox
            key={country}
            className='ml-6'
            label={country}
            checked={selected.includes(country)}
            onCheckedChange={(checked) =>
              setSelected(
                checked ? [...selected, country] : selected.filter((item) => item !== country),
              )
            }
          />
        ))}
      </div>
    );
  },
};

/** Use the `error` colour with a message when a form can't be sent without the checkbox. */
export const WithError: Story = {
  render: function Render() {
    const [isAccepted, setIsAccepted] = useState(false);
    const [hasError, setHasError] = useState(true);
    return (
      <form
        className='flex flex-col items-start gap-4'
        onSubmit={(event) => {
          event.preventDefault();
          setHasError(!isAccepted);
        }}
      >
        <div>
          <Checkbox
            label='I agree to the terms of use'
            color={hasError ? 'error' : 'primary'}
            checked={isAccepted}
            onCheckedChange={(checked) => setIsAccepted(checked === true)}
            aria-invalid={hasError}
            aria-describedby={hasError ? 'terms-error' : undefined}
          />
          {hasError && (
            <P id='terms-error' size='sm' marginBottom='none' className='text-error'>
              Agree to the terms of use to continue.
            </P>
          )}
        </div>
        <Button type='submit'>Create account</Button>
      </form>
    );
  },
};
