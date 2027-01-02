import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, P, ToastAction, Toaster, toast } from '@/index';

const VARIANTS = ['default', 'success', 'info', 'warning', 'error'] as const;

const meta: Meta<Parameters<typeof toast>[0]> = {
  title: 'Components/ToastButton',
  component: Toaster,
  subcomponents: { ToastAction },
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text', description: 'Short heading of the message.' },
    description: { control: 'text', description: 'Text under the title.' },
    variant: {
      control: 'select',
      options: VARIANTS,
      description:
        'What the message is about. All but `default` have a coloured line at the top, an icon and a coloured title.',
      table: { defaultValue: { summary: 'default' } },
    },
    duration: {
      control: 'number',
      description: 'Time in milliseconds until the message disappears.',
      table: { defaultValue: { summary: '5000' } },
    },
    action: { control: false, description: 'A `ToastAction` button, such as "Undo".' },
  },
  args: { title: 'Report saved', description: 'You can find it in your documents.' },
  render: (args) => (
    <>
      <Button endIcon='none' onClick={() => toast(args)}>
        Save report
      </Button>
      <Toaster />
    </>
  ),
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `duration` to give people more time for a longer text. Change the controls to try your own message. */
export const ConfigurableToast: Story = {
  args: {
    title: 'You are offline',
    description: 'Your changes are kept on this device until you have a connection again.',
    variant: 'warning',
    duration: 10000,
  },
  render: (args) => (
    <>
      <Button endIcon='none' onClick={() => toast(args)}>
        Show message
      </Button>
      <Toaster />
    </>
  ),
};

/** Use a `variant` that fits what happened, so that people see it before they read the text. */
export const Variants: Story = {
  render: () => (
    <>
      <div className='flex flex-wrap gap-4'>
        <Button
          variant='outline'
          endIcon='none'
          onClick={() => toast({ variant: 'success', title: 'Application sent' })}
        >
          Success
        </Button>
        <Button
          variant='outline'
          endIcon='none'
          onClick={() => toast({ variant: 'info', title: 'There is a new version of this page' })}
        >
          Info
        </Button>
        <Button
          variant='outline'
          endIcon='none'
          onClick={() => toast({ variant: 'warning', title: 'You will be logged out soon' })}
        >
          Warning
        </Button>
        <Button
          variant='outline'
          endIcon='none'
          onClick={() => toast({ variant: 'error', title: 'The file could not be uploaded' })}
        >
          Error
        </Button>
      </div>
      <Toaster />
    </>
  ),
};

/** Use a `ToastAction` to let people undo what they did, instead of asking them to confirm it first. */
export const WithUndo: Story = {
  render: function Render() {
    const [isArchived, setIsArchived] = useState(false);
    return (
      <>
        <P>Annual report: {isArchived ? 'archived' : 'active'}</P>
        <Button
          endIcon='none'
          disabled={isArchived}
          onClick={() => {
            setIsArchived(true);
            toast({
              title: 'Report archived',
              action: (
                <ToastAction
                  altText='Open the archive to restore the report'
                  onClick={() => setIsArchived(false)}
                >
                  Undo
                </ToastAction>
              ),
            });
          }}
        >
          Archive
        </Button>
        <Toaster />
      </>
    );
  },
};
