import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Input, Label, P, RadioGroup, RadioGroupItem } from '@/index';
import { COLOR_GROUPS } from '@/lib/colors';

const { brand, status, accent, sdg, categorical } = COLOR_GROUPS;
const COLORS = ['surface', 'foreground', ...brand, ...status, ...accent, ...sdg, ...categorical];

const meta = {
  title: 'Components/Radio Group',
  component: RadioGroup,
  subcomponents: { RadioGroupItem },
  tags: ['autodocs'],
  argTypes: {
    color: {
      control: 'select',
      options: COLORS,
      description: 'Colour of the border and the dot, such as `primary`, `error` or `sdg-5`.',
      table: {
        type: { summary: COLORS.map((color) => `"${color}"`).join(' | ') },
        defaultValue: { summary: 'primary' },
      },
    },
    children: { control: false },
  },
  args: {
    'aria-label': 'File format',
    defaultValue: 'pdf',
    onValueChange: fn(),
    children: (
      <>
        <RadioGroupItem value='pdf' label='PDF' />
        <RadioGroupItem value='word' label='Word' />
        <RadioGroupItem value='excel' label='Excel' />
      </>
    ),
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Put the options below each other when the text is long. Use `disabled` on an option that people can't choose. */
export const Vertical: Story = {
  render: () => (
    <div className='flex flex-col gap-2'>
      <P id='updates-label' marginBottom='none'>
        How often do you want to receive updates?
      </P>
      <RadioGroup aria-labelledby='updates-label' className='flex-col' defaultValue='month'>
        <RadioGroupItem value='week' label='Every week, with all news from your region' />
        <RadioGroupItem value='month' label='Every month, with the most important news' />
        <RadioGroupItem value='day' label='Every day (not available yet)' disabled />
      </RadioGroup>
    </div>
  ),
};

/** Use `value` with `onValueChange` when the choice changes something else, such as a field that is only needed for one option. */
export const OtherOption: Story = {
  render: function Render() {
    const [organization, setOrganization] = useState('other');
    return (
      <div className='flex flex-col gap-4'>
        <RadioGroup
          aria-label='Type of organization'
          value={organization}
          onValueChange={setOrganization}
        >
          <RadioGroupItem value='government' label='Government' />
          <RadioGroupItem value='ngo' label='Non-governmental organization' />
          <RadioGroupItem value='other' label='Other' />
        </RadioGroup>
        {organization === 'other' && (
          <div className='flex flex-col gap-2'>
            <Label htmlFor='other-organization'>What type of organization is it?</Label>
            <Input id='other-organization' />
          </div>
        )}
      </div>
    );
  },
};
