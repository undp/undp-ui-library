import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import {
  Button,
  Input,
  Label,
  P,
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from '@/index';

const meta = {
  title: 'Components/Popover',
  component: Popover,
  subcomponents: { PopoverTrigger, PopoverContent, PopoverAnchor },
  tags: ['autodocs'],
  argTypes: { children: { control: false } },
  args: {
    onOpenChange: fn(),
  },
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild>
        <Button variant='outline'>About this indicator</Button>
      </PopoverTrigger>
      <PopoverContent aria-label='About this indicator'>
        <P size='sm' marginBottom='none'>
          The Human Development Index combines health, education and standard of living.
        </P>
      </PopoverContent>
    </Popover>
  ),
} satisfies Meta<typeof Popover>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `open` with `onOpenChange` when a button in the popover must close it, such as in a short form. */
export const WithForm: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState('Projects in Kenya');
    return (
      <div className='flex flex-col items-start gap-4'>
        <P marginBottom='none'>Saved search: {name}</P>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button variant='outline'>Rename</Button>
          </PopoverTrigger>
          <PopoverContent aria-label='Rename the saved search' align='start'>
            <form
              className='flex flex-col items-start gap-3'
              onSubmit={(event) => {
                event.preventDefault();
                setName(String(new FormData(event.currentTarget).get('name')));
                setOpen(false);
              }}
            >
              <Label htmlFor='search-name'>Name</Label>
              <Input id='search-name' name='name' defaultValue={name} required />
              <Button type='submit' endIcon='none'>
                Save
              </Button>
            </form>
          </PopoverContent>
        </Popover>
      </div>
    );
  },
};

/** Use `side` and `align` when the popover would cover something that people need to see. */
export const Place: Story = {
  render: () => (
    <div className='flex flex-wrap gap-4'>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant='outline'>Below, from the start</Button>
        </PopoverTrigger>
        <PopoverContent aria-label='Source' align='start'>
          Source: Human Development Report Office
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant='outline'>On the right</Button>
        </PopoverTrigger>
        <PopoverContent aria-label='Source' side='right'>
          Source: Human Development Report Office
        </PopoverContent>
      </Popover>
    </div>
  ),
};
