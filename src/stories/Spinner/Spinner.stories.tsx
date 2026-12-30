import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, Spinner } from '@/index';

const meta: Meta<typeof Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Always say what is loading, so people and screen readers know why they wait. */
export const WithText: Story = {
  args: { size: 'lg', children: <span className='mt-3'>Loading projects</span> },
};

/** Use `show` to hide the spinner when the loading is done. */
export const ShowAndHide: Story = {
  render: function Render(args) {
    const [loading, setLoading] = useState(true);
    return (
      <div className='flex flex-col items-center gap-4'>
        <Button onClick={() => setLoading(!loading)}>{loading ? 'Stop' : 'Load again'}</Button>
        <Spinner {...args} show={loading}>
          <span className='mt-3'>Loading projects</span>
        </Spinner>
      </div>
    );
  },
};
