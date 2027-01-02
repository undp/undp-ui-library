import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { Button, Input, Label, Modal, P } from '@/index';

const meta = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: { open: { control: false }, children: { control: false }, footer: { control: 'text' } },
  args: {
    title: 'About this indicator',
    description: 'Human Development Index',
    children: (
      <P marginBottom='none'>
        The index combines three areas: a long and healthy life, access to knowledge, and a decent
        standard of living.
      </P>
    ),
    onClose: fn(),
  },
  render: function Render(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>About this indicator</Button>
        <Modal
          {...args}
          open={open}
          onClose={() => {
            setOpen(false);
            args.onClose?.();
          }}
        />
      </>
    );
  },
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a small modal to ask people to confirm something that can't be undone. */
export const Confirmation: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false);
    const handleClose = () => setOpen(false);
    return (
      <>
        <Button variant='outline' color='error' onClick={() => setOpen(true)}>
          Delete project
        </Button>
        <Modal
          open={open}
          onClose={handleClose}
          className='max-w-xl'
          title='Delete this project?'
          description="The project and its documents will be removed. You can't undo this."
          footer={
            <div className='flex flex-wrap gap-4'>
              <Button color='error' endIcon='none' onClick={handleClose}>
                Delete project
              </Button>
              <Button variant='outline' onClick={handleClose}>
                Keep project
              </Button>
            </div>
          }
        />
      </>
    );
  },
};

/** Use a modal for a short form, so that people can go on where they were after they save it. */
export const WithForm: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false);
    const [contact, setContact] = useState('Country office, Nairobi');
    return (
      <>
        <P>Contact: {contact}</P>
        <Button onClick={() => setOpen(true)}>Edit contact</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          className='max-w-2xl'
          title='Edit contact'
        >
          <form
            className='flex flex-col items-start gap-4'
            onSubmit={(event) => {
              event.preventDefault();
              setContact(String(new FormData(event.currentTarget).get('contact')));
              setOpen(false);
            }}
          >
            <Label htmlFor='contact'>Name or office</Label>
            <Input id='contact' name='contact' defaultValue={contact} required />
            <Button type='submit'>Save contact</Button>
          </form>
        </Modal>
      </>
    );
  },
};
