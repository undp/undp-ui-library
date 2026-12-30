import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileText } from 'lucide-react';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { FileUpload, P } from '@/index';

const meta = {
  title: 'Components/File Upload Button',
  component: FileUpload,
  tags: ['autodocs'],
  argTypes: { children: { control: false }, removeButtonLabel: { control: false } },
  args: { onValueChange: fn() },
} satisfies Meta<typeof FileUpload>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use `children` to say which files people can choose, together with `accept` and `multiple`. */
export const OwnText: Story = {
  args: {
    multiple: true,
    accept: '.pdf,.docx',
    children: (
      <div className='flex w-full cursor-pointer items-center gap-4 border-2 border-stroke border-dashed p-6 hover:bg-surface'>
        <FileText className='size-8 shrink-0 text-primary' strokeWidth={1} />
        <div>
          <P marginBottom='none'>Add the project documents</P>
          <P size='sm' marginBottom='none'>
            PDF or Word files. You can choose more than one.
          </P>
        </div>
      </div>
    ),
  },
};

const MAX_SIZE = 5 * 1024 * 1024;

/** Use `value` with `onValueChange` to refuse files, for example files that are too large. */
export const WithSizeLimit: Story = {
  render: function Render() {
    const [files, setFiles] = useState([
      new File(['Example'], 'annual-workplan.pdf', { type: 'application/pdf' }),
    ]);
    const [error, setError] = useState('');
    return (
      <>
        <FileUpload
          multiple
          aria-describedby='size-limit'
          value={files}
          onValueChange={(next) => {
            const tooLarge = next.filter((file) => file.size > MAX_SIZE);
            setFiles(next.filter((file) => file.size <= MAX_SIZE));
            setError(tooLarge.map((file) => `${file.name} is larger than 5 MB.`).join(' '));
          }}
        />
        <P id='size-limit' size='sm' marginBottom='none' className='mt-4'>
          Each file can be up to 5 MB.
        </P>
        <P role='alert' size='sm' marginBottom='none' className='text-error'>
          {error}
        </P>
      </>
    );
  },
};
