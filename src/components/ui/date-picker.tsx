import { cva, type VariantProps } from 'class-variance-authority';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import * as React from 'react';
import type { PropsSingle } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { Calendar } from './calendar-card';
import { Popover, PopoverContent, PopoverTrigger } from './popover';

type SingleCalendarProps = Omit<PropsSingle, 'mode'>;

const datePickerVariants = cva(
  'w-full flex items-center gap-2 h-auto bg-background text-content-primary text-base transition-colors focus-visible:outline-hidden focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-disabled placeholder:text-content-placeholder',
  {
    variants: {
      variant: {
        light: 'border border-stroke',
        normal: 'border-2 border-foreground',
      },
      rounded: {
        base: 'rounded-base',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        full: 'rounded-full',
      },
      inputSize: {
        sm: 'px-2.5 py-1',
        base: 'p-2.5',
      },
    },
    defaultVariants: {
      inputSize: 'base',
      variant: 'normal',
      rounded: 'base',
    },
  },
);

export function DatePicker({
  selected,
  onSelect,
  disablePopover,
  classNames,
  variant,
  inputSize,
  rounded,
  placeHolder = 'Pick a date',
  ...props
}: SingleCalendarProps &
  VariantProps<typeof datePickerVariants> & {
    disablePopover?: boolean;
    classNames?: {
      popOverTrigger?: string;
      popOverContent?: string;
      popOverTriggerIcon?: string;
    };
    placeHolder?: string;
  }) {
  const [date, setDate] = React.useState(selected);
  const [prevSelected, setPrevSelected] = React.useState(selected);
  // When the parent changes `selected`, follow it. This is what makes clearing work.
  if (selected !== prevSelected) {
    setPrevSelected(selected);
    setDate(selected);
  }
  const [open, setOpen] = React.useState(false);
  const displayDate = selected ?? date;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={disablePopover}
        className={cn(
          datePickerVariants({ inputSize, variant, rounded }),
          classNames?.popOverTrigger,
        )}
      >
        <CalendarIcon
          className={cn('size-4 text-content-placeholder', classNames?.popOverTriggerIcon)}
        />
        {displayDate ? (
          <p className='p-0 font-body text-content-primary'>{format(displayDate, 'MMM d, yyyy')}</p>
        ) : (
          <p className='p-0 font-body text-content-placeholder'>{placeHolder}</p>
        )}
      </PopoverTrigger>
      <PopoverContent className={cn('w-auto p-0', classNames?.popOverContent)} align='start'>
        <Calendar
          mode='single'
          selected={displayDate}
          onSelect={(date, triggerDate, modifiers, event) => {
            setDate(date);
            onSelect?.(date, triggerDate, modifiers, event);
            setOpen(false);
          }}
          {...props}
        />
      </PopoverContent>
    </Popover>
  );
}
