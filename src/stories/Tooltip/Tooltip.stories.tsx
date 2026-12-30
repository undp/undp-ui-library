import type { Meta, StoryObj } from '@storybook/react-vite';
import { Download, Link, Printer } from 'lucide-react';
import { fn } from 'storybook/test';
import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/index';

const ACTIONS = [
  { label: 'Download', Icon: Download },
  { label: 'Print', Icon: Printer },
  { label: 'Copy link', Icon: Link },
];

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  subcomponents: { TooltipProvider, TooltipTrigger, TooltipContent },
  tags: ['autodocs'],
  argTypes: { children: { control: false } },
  args: {
    onOpenChange: fn(),
  },
  render: (args) => (
    <TooltipProvider>
      <Tooltip {...args}>
        <TooltipTrigger asChild>
          <Button>Export</Button>
        </TooltipTrigger>
        <TooltipContent>Saves the table as a CSV file</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
} satisfies Meta<typeof Tooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Use a tooltip for each button with only an icon. One `TooltipProvider` around them is enough. */
export const IconButtons: Story = {
  render: () => (
    <TooltipProvider delayDuration={200}>
      <div className='flex gap-4'>
        {ACTIONS.map(({ label, Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <Button variant='icon' padding='none' aria-label={label}>
                <Icon />
              </Button>
            </TooltipTrigger>
            <TooltipContent side='bottom'>{label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  ),
};

/** Use it without a `Button` to explain an abbreviation in a text. */
export const Abbreviation: Story = {
  render: () => (
    <TooltipProvider>
      <div className='text-content-primary'>
        Countries are sorted by their{' '}
        <Tooltip>
          <TooltipTrigger className='underline decoration-dotted'>HDI</TooltipTrigger>
          <TooltipContent>Human Development Index</TooltipContent>
        </Tooltip>
        .
      </div>
    </TooltipProvider>
  ),
};
