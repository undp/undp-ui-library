import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Button, CheckboxGroup, CheckboxGroupItem, P } from '@/index';

const meta: Meta<typeof CheckboxGroup> = {
  title: 'Components/Checkbox Group',
  component: CheckboxGroup,
  subcomponents: { CheckboxGroupItem },
  tags: ['autodocs'],
  args: {
    role: 'group',
    'aria-label': 'Languages',
    defaultValue: ['en'],
    onValueChange: fn(),
    children: (
      <>
        <CheckboxGroupItem value='en' label='English' />
        <CheckboxGroupItem value='fr' label='French' />
        <CheckboxGroupItem value='es' label='Spanish' />
      </>
    ),
  },
  argTypes: { children: { control: false } },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Put the options below each other when the text is long. Use `disabled` on an option that people can't choose. */
export const Vertical: Story = {
  render: () => (
    <div className='flex flex-col gap-2'>
      <P id='documents-label' marginBottom='none'>
        Which documents do you want to receive?
      </P>
      <CheckboxGroup
        role='group'
        aria-labelledby='documents-label'
        className='flex-col'
        defaultValue={['summary']}
      >
        <CheckboxGroupItem value='summary' label='Summary for decision makers' />
        <CheckboxGroupItem value='report' label='Full report with all annexes' />
        <CheckboxGroupItem value='data' label='Data tables (available after the launch)' disabled />
      </CheckboxGroup>
    </div>
  ),
};

const REGIONS = [
  'Africa',
  'Arab States',
  'Asia and the Pacific',
  'Latin America and the Caribbean',
];

/** Use `value` with `onValueChange` when something else can change the selection too, such as a button that clears it. */
export const FilterWithClearButton: Story = {
  render: function Render() {
    const [regions, setRegions] = useState(['Africa']);
    return (
      <div className='flex flex-col items-start gap-4'>
        <CheckboxGroup
          role='group'
          aria-label='Regions'
          className='flex-col'
          value={regions}
          onValueChange={setRegions}
        >
          {REGIONS.map((region) => (
            <CheckboxGroupItem key={region} value={region} label={region} />
          ))}
        </CheckboxGroup>
        <P marginBottom='none' role='status'>
          {regions.length ? `Showing ${regions.join(', ')}` : 'Showing all regions'}
        </P>
        <Button
          variant='outline'
          endIcon='none'
          disabled={!regions.length}
          onClick={() => setRegions([])}
        >
          Clear regions
        </Button>
      </div>
    );
  },
};
