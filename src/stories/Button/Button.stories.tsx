import type { Meta, StoryObj } from '@storybook/react-vite';
import { Download, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Button, Input, Label } from '@/index';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: { asChild: { control: false } },
  args: { children: 'Read the report', onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use one `primary` button for the main action, and `outline` or `text` for the less important ones. */
export const MainAndOtherActions: Story = {
  render: () => (
    <div className='flex flex-wrap gap-4'>
      <Button endIcon='none'>Save changes</Button>
      <Button variant='outline'>Preview</Button>
      <Button variant='text'>Cancel</Button>
    </div>
  ),
};

/** Use `asChild` with a link to go to another page or download a file, and an `endIcon` that says what the link does. */
export const Links: Story = {
  render: () => (
    <div className='flex flex-wrap gap-8'>
      <Button asChild variant='link' padding='none'>
        <a href='https://www.undp.org/'>About our work</a>
      </Button>
      <Button asChild variant='link' padding='none' endIcon='download'>
        <a href='https://www.undp.org/publications'>Download the annual report</a>
      </Button>
      <Button asChild variant='link' padding='none' endIcon='external-link'>
        <a href='https://www.un.org/' target='_blank' rel='noreferrer'>
          United Nations website
        </a>
      </Button>
    </div>
  ),
};

/** Use `icon` when there is no room for text, such as in a table row, and say what it does in `aria-label`. */
export const IconOnly: Story = {
  render: () => (
    <div className='flex gap-2'>
      <Button variant='icon' padding='sm' aria-label='Edit project'>
        <Pencil size={20} />
      </Button>
      <Button variant='icon' padding='sm' aria-label='Download project data'>
        <Download size={20} />
      </Button>
      <Button variant='icon' padding='sm' color='error' aria-label='Delete project'>
        <Trash2 size={20} />
      </Button>
    </div>
  ),
};

/** Use `type='submit'` to send a form, and `disabled` while the form can't be sent yet. */
export const SubmitForm: Story = {
  render: function Render() {
    const [name, setName] = useState('');
    return (
      <form
        className='flex max-w-md flex-col items-start gap-4'
        onSubmit={(event) => event.preventDefault()}
      >
        <Label htmlFor='project-name'>Project name</Label>
        <Input id='project-name' value={name} onChange={(event) => setName(event.target.value)} />
        <Button type='submit' disabled={!name}>
          Create project
        </Button>
      </form>
    );
  },
};
