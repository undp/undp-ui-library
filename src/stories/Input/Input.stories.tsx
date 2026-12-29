import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Button, Input, Label, P } from '@/index';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: { id: 'project-name', placeholder: 'For example: Mangrove restoration', onChange: fn() },
  render: (args) => (
    <div className='flex flex-col gap-2'>
      <Label htmlFor={args.id}>Project name</Label>
      <Input {...args} />
    </div>
  ),
} satisfies Meta<typeof Input>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use the `light` border and the `sm` size where a field should stand out less, such as in a row of filters. */
export const LightAndSmall: Story = {
  args: { borderWeight: 'light', size: 'sm' },
};

/** Use `disabled` for a field that people can't fill in yet, and `readOnly` for text that they can still select and copy. */
export const DisabledAndReadOnly: Story = {
  render: () => (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-2'>
        <Label htmlFor='district'>District (choose a country first)</Label>
        <Input id='district' disabled />
      </div>
      <div className='flex flex-col gap-2'>
        <Label htmlFor='reference'>Reference number</Label>
        <Input id='reference' readOnly defaultValue='REF-EXAMPLE-01' />
      </div>
    </div>
  ),
};

/** Use `aria-invalid`, the `border-error` class and a message that says how to correct the text. */
export const WithError: Story = {
  render: function Render() {
    const [email, setEmail] = useState('amina.example.org');
    const [hasError, setHasError] = useState(true);
    return (
      <form
        noValidate
        className='flex flex-col items-start gap-4'
        onSubmit={(event) => {
          event.preventDefault();
          setHasError(!email.includes('@'));
        }}
      >
        <div className='flex w-full flex-col gap-2'>
          <Label htmlFor='email'>Email address</Label>
          <Input
            id='email'
            type='email'
            autoComplete='email'
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={hasError ? 'border-error' : undefined}
            aria-invalid={hasError}
            aria-describedby={hasError ? 'email-error' : undefined}
          />
          {hasError && (
            <P id='email-error' size='sm' marginBottom='none' className='text-error'>
              Enter an email address with an @, such as name@example.org.
            </P>
          )}
        </div>
        <Button type='submit'>Subscribe</Button>
      </form>
    );
  },
};
