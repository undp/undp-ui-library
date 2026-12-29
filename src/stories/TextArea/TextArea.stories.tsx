import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Label, P, Textarea } from '@/index';

const meta = {
  title: 'Components/Text area',
  component: Textarea,
  tags: ['autodocs'],
  args: { id: 'summary', placeholder: 'What will the project change?', onChange: fn() },
  render: (args) => (
    <div className='flex flex-col gap-2'>
      <Label htmlFor={args.id}>Project summary</Label>
      <Textarea {...args} />
    </div>
  ),
} satisfies Meta<typeof Textarea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const LIMIT = 300;

/** Show how many characters are left when the text has a limit. */
export const WithCharacterLimit: Story = {
  render: function Render() {
    const [text, setText] = useState('The project helps farmers to store and sell their cocoa.');
    return (
      <div className='flex flex-col gap-2'>
        <Label htmlFor='abstract'>Abstract</Label>
        <Textarea
          id='abstract'
          rows={4}
          maxLength={LIMIT}
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-describedby='abstract-count'
        />
        <P id='abstract-count' size='sm' marginBottom='none'>
          {LIMIT - text.length} characters left
        </P>
      </div>
    );
  },
};

/** Use `aria-invalid`, the `border-error` class and a message that says what is missing. */
export const WithError: Story = {
  render: () => (
    <div className='flex flex-col gap-2'>
      <Label htmlFor='reason'>Reason for the change</Label>
      <Textarea id='reason' className='border-error' aria-invalid aria-describedby='reason-error' />
      <P id='reason-error' size='sm' marginBottom='none' className='text-error'>
        Explain why the budget changes.
      </P>
    </div>
  ),
};
