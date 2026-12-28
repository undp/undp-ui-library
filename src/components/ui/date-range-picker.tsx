import { cva, type VariantProps } from 'class-variance-authority';
import { format, subDays } from 'date-fns';
import { ArrowRight, CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import type { PropsSingle } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { Calendar } from './calendar-card';
import { Popover, PopoverContent, PopoverTrigger } from './popover';

type SingleCalendarProps = Omit<PropsSingle, 'mode' | 'onSelect'>;

const datePickerVariants = cva(
  'w-full flex items-center gap-2 h-auto bg-background rounded-base text-content-primary text-base transition-colors focus-visible:outline-hidden focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-disabled placeholder:text-content-placeholder',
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

export function DateRangePicker({
  onValueChange,
  value,
  defaultValue,
  disablePopover,
  classNames,
  borderWeight,
  size,
  rounded,
  numberOfMonths = 2,
  ...props
}: SingleCalendarProps &
  VariantProps<typeof datePickerVariants> & {
    numberOfMonths?: number;
    disablePopover?: boolean;
    classNames?: {
      popoverTrigger?: string;
      popoverContent?: string;
      popoverTriggerIcon?: string;
    };
    onValueChange?: (range: { from: Date | undefined; to: Date | undefined }) => void;
    /** Controlled range. Pass `{ from: undefined, to: undefined }` to clear it. */
    value?: {
      from: Date | undefined;
      to: Date | undefined;
    };
    defaultValue?: {
      from: Date | undefined;
      to: Date | undefined;
    };
  }) {
  const [internalRange, setInternalRange] = useState<{
    from: Date | undefined;
    to: Date | undefined;
  }>({
    from: defaultValue?.from || undefined,
    to: defaultValue?.to || undefined,
  });
  const range = value ?? internalRange;

  const [selectingStart, setSelectingStart] = useState(true);
  const [open, setOpen] = useState(false);
  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) {
      setInternalRange(range);
      setSelectingStart(!range.from || Boolean(range.to));
    }
  };
  const handleSelect = (date: Date | undefined) => {
    if (!date) return;

    let nextRange: typeof range;
    if (selectingStart) {
      nextRange = { from: date, to: undefined };
      setSelectingStart(false);
    } else {
      const start = internalRange.from;
      nextRange = start && date < start ? { from: date, to: start } : { from: start, to: date };
      setSelectingStart(true);
      setOpen(false);
    }
    setInternalRange(nextRange);
    onValueChange?.(nextRange);
  };
  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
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
        {range.from ? (
          <div className='flex grow items-center gap-4'>
            <p className='grow p-0 text-left font-body text-content-primary'>
              {format(range.from, 'MMM d, yyyy')}
            </p>
            <ArrowRight size={14} className='text-content-primary' />
            {range.to ? (
              <p className='grow p-0 text-left font-body text-content-primary'>
                {format(range.to, 'MMM d, yyyy')}
              </p>
            ) : (
              <div className='grow text-left text-content-placeholder'>
                {selectingStart ? 'Start date' : 'End date'}
              </div>
            )}
          </div>
        ) : (
          <div className='flex grow items-center gap-4'>
            <p className='grow p-0 text-left font-body text-content-placeholder'>Start date</p>
            <ArrowRight size={14} className='text-content-primary' />
            <p className='grow p-0 text-left font-body text-content-placeholder'>End date</p>
          </div>
        )}
      </PopoverTrigger>
      <PopoverContent className={cn('w-auto p-0', classNames?.popoverContent)} align='start'>
        <Calendar
          defaultMonth={range.from}
          mode='single'
          numberOfMonths={numberOfMonths}
          selected={selectingStart ? range.from : range.to}
          modifiers={{
            range_start: range.from ? [range.from] : [],
            range_middle:
              range.from && range.to ? { from: range.from, to: subDays(range.to, 1) } : undefined,
            range_end: range.to ? [range.to] : [],
          }}
          onSelect={(date) => {
            handleSelect(date);
          }}
          {...props}
        />
      </PopoverContent>
    </Popover>
  );
}
