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
      /**
       * Look of the border: `light` is thin and grey, `normal` is thick and dark.
       * @default normal
       */
      borderWeight: {
        light: 'border border-stroke',
        normal: 'border-2 border-foreground',
      },
      /**
       * How round the corners are.
       * @default base
       */
      rounded: {
        base: 'rounded-base',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        full: 'rounded-full',
      },
      /**
       * Height of the field. The text stays the same size.
       * @default base
       */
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

/**
 * A field that opens a calendar, where people choose one day.
 *
 * For a first and a last day, use `DateRangePicker`. For a day with a time, use `DateTimePicker`. To show the calendar on the page, use `Calendar`.
 *
 * Use `defaultValue` if the field can keep its own state, and `value` with `onValueChange` if you keep the state yourself.
 */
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
    /**
     * Turns off the field, so that people can't open the calendar.
     * @default false
     */
    disablePopover?: boolean;
    /** Classes for the parts: `popoverTrigger` for the field, `popoverTriggerIcon` for the icon in it and `popoverContent` for the panel with the calendar. */
    classNames?: {
      popoverTrigger?: string;
      popoverContent?: string;
      popoverTriggerIcon?: string;
    };
    /** Text in the field while no day is chosen. */
    placeholder?: string;
    /** The chosen day. Use it with `onValueChange` if you keep the state yourself. `undefined` clears the field. */
    value?: Date;
    /** The chosen day at the start, if the field can keep its own state. */
    defaultValue?: Date;
    /** Runs with the chosen day, or with `undefined` when people click the chosen day again to clear it. */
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
