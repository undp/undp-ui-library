import { cva, type VariantProps } from 'class-variance-authority';
import { format, subDays } from 'date-fns';
import { ArrowRight, CalendarIcon } from 'lucide-react';
import { useId, useState } from 'react';
import type { Matcher, PropsSingle } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { Calendar } from './calendar-card';
import { Popover, PopoverContent, PopoverTrigger } from './popover';

type SingleCalendarPropsType = Omit<PropsSingle, 'mode' | 'onSelect'>;

const dateRangePickerVariants = cva(
  'w-full flex items-center gap-2 h-auto bg-background rounded-base text-content-primary text-base transition-colors focus-visible:outline-hidden focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-disabled placeholder:text-content-placeholder',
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
 * A field that opens a calendar, where people choose a first and a last day.
 *
 * For one day, use `DatePicker`. For days with times, use `DateTimeRangePicker`.
 *
 * Use `defaultValue` if the field can keep its own state, and `value` with `onValueChange` if you keep the state yourself. Give the field a `Label`, with the `id` of the field in its `htmlFor`, or an `aria-label`. Screen readers also say the chosen days.
 */
export function DateRangePicker({
  onValueChange,
  value,
  defaultValue,
  disabled,
  classNames,
  borderWeight,
  size,
  id,
  'aria-label': ariaLabel,
  rounded,
  numberOfMonths = 2,
  disabledDates,
  ...props
}: SingleCalendarPropsType &
  VariantProps<typeof dateRangePickerVariants> & {
    /** How many months the calendar shows next to each other. Use 1 where there is little space. */
    numberOfMonths?: number;
    /** Use it in the `htmlFor` of a `Label`. */
    id?: string;
    /** Name of the field for screen readers, if it has no `Label`. */
    'aria-label'?: string;
    /**
     * Turns off the field, so that people can't open the calendar.
     * @default false
     */
    disabled?: boolean;
    /** Classes for the parts: `popoverTrigger` for the field, `popoverTriggerIcon` for the icon in it and `popoverContent` for the panel with the calendar. */
    classNames?: {
      popoverTrigger?: string;
      popoverContent?: string;
      popoverTriggerIcon?: string;
    };
    /** Days that people can't choose, such as `{ before: new Date() }` or `{ dayOfWeek: [0, 6] }`. To turn off the whole field, use `disabled`. */
    disabledDates?: Matcher | Matcher[];
    /** Runs after each click. After the first click `to` is `undefined`, so check that both days are there before you use the range. If the second day is earlier, the two days change places. */
    onValueChange?: (range: { from: Date | undefined; to: Date | undefined }) => void;
    /** Controlled range. Pass `{ from: undefined, to: undefined }` to clear it. */
    value?: {
      from: Date | undefined;
      to: Date | undefined;
    };
    /** The chosen range at the start, if the field can keep its own state. */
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

  const [isSelectingStart, setIsSelectingStart] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const handleOpenChange = (isNextOpen: boolean) => {
    setIsOpen(isNextOpen);
    if (isNextOpen) {
      setInternalRange(range);
      setIsSelectingStart(!range.from || Boolean(range.to));
    }
  };
  const handleSelect = (date: Date | undefined) => {
    if (!date) return;

    let nextRange: typeof range;
    if (isSelectingStart) {
      nextRange = { from: date, to: undefined };
      setIsSelectingStart(false);
    } else {
      const start = internalRange.from;
      nextRange = start && date < start ? { from: date, to: start } : { from: start, to: date };
      setIsSelectingStart(true);
      setIsOpen(false);
    }
    setInternalRange(nextRange);
    onValueChange?.(nextRange);
  };
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const valueId = `${triggerId}-value`;
  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        id={triggerId}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabel ? `${triggerId} ${valueId}` : undefined}
        aria-describedby={id && !ariaLabel ? valueId : undefined}
        disabled={disabled}
        className={cn(
          dateRangePickerVariants({ size, borderWeight, rounded }),
          classNames?.popoverTrigger,
        )}
      >
        <CalendarIcon
          className={cn('size-4 text-content-placeholder', classNames?.popoverTriggerIcon)}
        />
        {range.from ? (
          <div id={valueId} className='flex grow items-center gap-4'>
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
                {isSelectingStart ? 'Start date' : 'End date'}
              </div>
            )}
          </div>
        ) : (
          <div id={valueId} className='flex grow items-center gap-4'>
            <p className='grow p-0 text-left font-body text-content-placeholder'>Start date</p>
            <ArrowRight size={14} className='text-content-primary' />
            <p className='grow p-0 text-left font-body text-content-placeholder'>End date</p>
          </div>
        )}
      </PopoverTrigger>
      <PopoverContent
        aria-labelledby={triggerId}
        className={cn('w-auto p-0', classNames?.popoverContent)}
        align='start'
      >
        <Calendar
          defaultMonth={range.from}
          mode='single'
          numberOfMonths={numberOfMonths}
          selected={isSelectingStart ? range.from : range.to}
          modifiers={{
            range_start: range.from ? [range.from] : [],
            range_middle:
              range.from && range.to ? { from: range.from, to: subDays(range.to, 1) } : undefined,
            range_end: range.to ? [range.to] : [],
          }}
          disabled={disabledDates}
          onSelect={(date) => {
            handleSelect(date);
          }}
          {...props}
        />
      </PopoverContent>
    </Popover>
  );
}
