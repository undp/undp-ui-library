import type { Meta, StoryObj } from '@storybook/react-vite';
import { Search, Send } from 'lucide-react';
import { useState } from 'react';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  Label,
  P,
} from '@/index';

const meta = {
  title: 'Components/InputGroup',
  component: InputGroup,
  subcomponents: {
    InputGroupAddon,
    InputGroupInput,
    InputGroupTextarea,
    InputGroupText,
    InputGroupButton,
  },
  tags: ['autodocs'],
  argTypes: { children: { control: false } },
  args: {
    children: (
      <>
        <InputGroupAddon>
          <InputGroupText>
            <Search />
          </InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label='Search projects' placeholder='Search projects' />
        <InputGroupAddon align='inline-end'>
          <InputGroupButton aria-label='Search'>
            <Search />
          </InputGroupButton>
        </InputGroupAddon>
      </>
    ),
  },
} satisfies Meta<typeof InputGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use text next to the field for a part that is always the same, such as a currency or the start of a web address. */
export const WithUnits: Story = {
  render: () => (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-2'>
        <Label htmlFor='budget'>Budget in US dollars</Label>
        <InputGroup>
          <InputGroupAddon variant='background'>
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput id='budget' type='number' min={0} defaultValue={50000} />
        </InputGroup>
      </div>
      <div className='flex flex-col gap-2'>
        <Label htmlFor='website'>Website</Label>
        <InputGroup borderWeight='light'>
          <InputGroupAddon>
            <InputGroupText variant='primary'>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput id='website' defaultValue='www.undp.org' />
        </InputGroup>
      </div>
    </div>
  ),
};

const LIMIT = 200;

/** Use an addon below a textarea for a character count and a send button. */
export const WithTextarea: Story = {
  render: function Render() {
    const [comment, setComment] = useState('');
    return (
      <InputGroup>
        <InputGroupTextarea
          aria-label='Comment'
          placeholder='Write a comment'
          rows={3}
          maxLength={LIMIT}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
        <InputGroupAddon align='block-end' variant='background' className='justify-between'>
          <InputGroupText>
            {comment.length} of {LIMIT} characters
          </InputGroupText>
          <InputGroupButton
            size='icon-sm'
            aria-label='Send comment'
            disabled={!comment}
            onClick={() => setComment('')}
          >
            <Send />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    );
  },
};

/** Set `aria-invalid` on the field, and the whole group gets the error style. */
export const WithError: Story = {
  render: () => (
    <div className='flex flex-col gap-2'>
      <Label htmlFor='share'>Share of the budget</Label>
      <InputGroup>
        <InputGroupInput
          id='share'
          type='number'
          defaultValue={120}
          aria-invalid
          aria-describedby='share-error'
        />
        <InputGroupAddon align='inline-end'>
          <InputGroupText variant='primary'>%</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <P id='share-error' size='sm' marginBottom='none' className='text-error'>
        Enter a number from 0 to 100.
      </P>
    </div>
  ),
};
