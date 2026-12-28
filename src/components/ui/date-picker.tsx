import { cva, type VariantProps } from 'class-variance-authority';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import * as React from 'react';
import type { PropsSingle } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { Calendar } from './calendar-card';
import { Popover, PopoverContent, PopoverTrigger } from './popover';

type SingleCalendarProps = Omit<PropsSingle, 'mode' | 'selected' | 'onSelect'>;

const datePickerVariants = cva(
  'w-full flex items-center gap-2 h-auto bg-background text-content-primary text-base transition-colors focus-visible:outline-hidden focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-disabled placeholder:text-content-placeholder',
  {
    variants: {
      borderWeight: {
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
      size: {
        sm: 'px-2.5 py-1',
        base: 'p-2.5',
      },
    },
    defaultVariants: {
      size: 'base',
      borderWeight: 'normal',
      rounded: 'base',
    },
  },
);

export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  disablePopover,
  classNames,
  borderWeight,
  size,
  rounded,
  placeholder = 'Pick a date',
  ...props
}: SingleCalendarProps &
  VariantProps<typeof datePickerVariants> & {
    disablePopover?: boolean;
    classNames?: {
      popoverTrigger?: string;
      popoverContent?: string;
      popoverTriggerIcon?: string;
    };
    placeholder?: string;
    value?: Date;
    defaultValue?: Date;
    onValueChange?: (date: Date | undefined) => void;
  }) {
  const [date, setDate] = React.useState(value ?? defaultValue);
  const [prevValue, setPrevValue] = React.useState(value);
  // When the parent changes `value`, follow it. This is what makes clearing work.
  if (value !== prevValue) {
    setPrevValue(value);
    setDate(value);
  }
  const [open, setOpen] = React.useState(false);
  const displayDate = value ?? date;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={disablePopover}
        className={cn(
          datePickerVariants({ size, borderWeight, rounded }),
          classNames?.popoverTrigger,
        )}
      >
        <CalendarIcon
          className={cn('size-4 text-content-placeholder', classNames?.popoverTriggerIcon)}
        />
        {displayDate ? (
          <p className='p-0 font-body text-content-primary'>{format(displayDate, 'MMM d, yyyy')}</p>
        ) : (
          <p className='p-0 font-body text-content-placeholder'>{placeholder}</p>
        )}
      </PopoverTrigger>
      <PopoverContent className={cn('w-auto p-0', classNames?.popoverContent)} align='start'>
        <Calendar
          defaultMonth={displayDate}
          {...props}
          mode='single'
          selected={displayDate}
          onSelect={(date) => {
            setDate(date);
            onValueChange?.(date);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
