import { cva, type VariantProps } from 'class-variance-authority';
import { addDays, format, startOfDay } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { dateMatchModifiers, type Matcher, type PropsSingle } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { Calendar } from './calendar-card';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import { Separator } from './separator';

type SingleCalendarPropsType = Omit<PropsSingle, 'mode' | 'selected' | 'onSelect'>;

const dateTimePickerVariants = cva(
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

const getNextAllowed = (value: number, noOfOptions: number, disabled: number[]) =>
  Array.from({ length: noOfOptions }, (_, option) => (value + option) % noOfOptions).find(
    (option) => !disabled.includes(option),
  ) ?? value;

const getNextAllowedDay = (disabledDates: Matcher | Matcher[] = []) => {
  const today = startOfDay(new Date());
  return (
    Array.from({ length: 366 }, (_, noOfDays) => addDays(today, noOfDays)).find(
      (day) => !dateMatchModifiers(day, disabledDates),
    ) ?? today
  );
};

const scrollToSelected = (list: HTMLDivElement | null) => {
  const selected = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
  if (list && selected) list.scrollTop = selected.offsetTop - list.clientHeight / 2;
};

/**
 * A field that opens a calendar with a list of hours and minutes, where people choose a day and a time.
 *
 * For a day without a time, use `DatePicker`. For a start and an end, use `DateTimeRangePicker`.
 *
 * Use `defaultValue` if the field can keep its own state, and `value` with `onValueChange` if you keep the state yourself. Give the field a `Label`, with the `id` of the field in its `htmlFor`, or an `aria-label`. Screen readers also say the chosen day and time. The panel stays open until people click outside it, and times use the 24-hour clock.
 */
export function DateTimePicker({
  value,
  defaultValue,
  rounded,
  disabledDates,
  disabled,
  classNames,
  borderWeight,
  size,
  id,
  'aria-label': ariaLabel,
  onValueChange,
  disabledHours = [],
  disabledMinutes = [],
  placeholder = 'Pick a date and time',
  ...props
}: SingleCalendarPropsType &
  VariantProps<typeof dateTimePickerVariants> & {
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
    /** The chosen day and time. Use it with `onValueChange` if you keep the state yourself. `undefined` clears the field. */
    value?: Date;
    /** The chosen day and time at the start, if the field can keep its own state. */
    defaultValue?: Date;
    /** Runs each time people click a day, an hour or a minute. The time is 00:00, or the first allowed time after it, until people choose one, and the day is today, or the first allowed day after it, if they choose a time first. */
    onValueChange?: (date?: Date) => void;
    /** Hours that people can't choose, from 0 to 23. They are the same for every day. */
    disabledHours?: number[];
    /** Minutes that people can't choose, from 0 to 59. They are the same for every hour. */
    disabledMinutes?: number[];
    /** Days that people can't choose, such as `{ before: new Date() }` or `{ dayOfWeek: [0, 6] }`. To turn off the whole field, use `disabled`. */
    disabledDates?: Matcher | Matcher[];
    /** Text in the field while no day is chosen. */
    placeholder?: string;
  }) {
  const [date, setDate] = useState(value ?? defaultValue);
  const [prevValue, setPrevValue] = useState(value);
  if (value !== prevValue) {
    setPrevValue(value);
    setDate(value);
  }
  const displayDate = value ?? date;
  const hour = displayDate?.getHours() ?? 0;
  const minute = displayDate?.getMinutes() ?? 0;
  const updateDate = (day: Date, nextHour: number, nextMinute: number) => {
    const nextDate = new Date(day);
    nextDate.setHours(
      getNextAllowed(nextHour, 24, disabledHours),
      getNextAllowed(nextMinute, 60, disabledMinutes),
      0,
      0,
    );
    setDate(nextDate);
    onValueChange?.(nextDate);
  };
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const valueId = `${triggerId}-value`;
  return (
    <Popover>
      <PopoverTrigger
        id={triggerId}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabel ? `${triggerId} ${valueId}` : undefined}
        aria-describedby={id && !ariaLabel ? valueId : undefined}
        disabled={disabled}
        className={cn(
          dateTimePickerVariants({ size, borderWeight, rounded }),
          classNames?.popoverTrigger,
        )}
      >
        <CalendarIcon
          className={cn('size-4 text-content-placeholder', classNames?.popoverTriggerIcon)}
        />
        {displayDate ? (
          <p id={valueId} className='p-0 font-body text-content-primary'>
            {format(displayDate, 'MMM d, yyyy HH:mm')}
          </p>
        ) : (
          <p id={valueId} className='p-0 font-body text-content-placeholder'>
            {placeholder}
          </p>
        )}
      </PopoverTrigger>
      <PopoverContent
        aria-labelledby={triggerId}
        className={cn('w-auto p-0', classNames?.popoverContent)}
        align='start'
      >
        <div className='flex items-stretch gap-0'>
          <Calendar
            defaultMonth={displayDate}
            disabled={disabledDates}
            {...props}
            mode='single'
            selected={displayDate}
            onSelect={(selectedDate) => {
              if (!selectedDate) return;
              updateDate(selectedDate, hour, minute);
            }}
          />
          <Separator orientation='vertical' color='surface-lg' />
          <div className='flex min-h-0 flex-1 flex-col items-stretch gap-4 bg-surface-2xs px-2 pt-2'>
            <p className='mb-0 flex h-7 items-center justify-center text-content-primary text-sm'>
              {String(hour).padStart(2, '0')}:{String(minute).padStart(2, '0')}
            </p>
            <div className='relative min-h-0 w-33.75 flex-1 pb-1'>
              <div className='absolute inset-0 flex min-h-0 w-fit gap-0.5'>
                <div
                  ref={scrollToSelected}
                  className='undp-scrollbar flex min-h-0 flex-col items-center gap-1.5 overflow-y-auto overflow-x-hidden px-4'
                >
                  <p className='sticky top-0 mb-0 bg-surface font-bold text-content-primary text-sm'>
                    HH
                  </p>
                  {Array.from({ length: 24 }, (_, hourOption) => (
                    <button
                      // biome-ignore lint/suspicious/noArrayIndexKey: This array is not expected to change
                      key={hourOption}
                      type='button'
                      className={cn(
                        'mb-0 cursor-pointer rounded-sm p-1 text-content-primary text-sm hover:bg-surface hover:text-content-primary disabled:pointer-events-none disabled:opacity-disabled',
                        hourOption === hour &&
                          'bg-surface-hard font-bold text-content-primary hover:bg-surface-hard-hover',
                      )}
                      aria-pressed={hourOption === hour}
                      onClick={() =>
                        updateDate(
                          displayDate ?? getNextAllowedDay(disabledDates),
                          hourOption,
                          minute,
                        )
                      }
                      disabled={disabledHours.includes(hourOption)}
                    >
                      {String(hourOption).padStart(2, '0')}
                    </button>
                  ))}
                </div>
                <div
                  ref={scrollToSelected}
                  className='overflow-x-hidden! undp-scrollbar flex min-h-0 flex-col items-center gap-1.5 overflow-y-auto px-4'
                >
                  <p className='sticky top-0 mb-0 bg-surface font-bold text-content-primary text-sm'>
                    MM
                  </p>
                  {Array.from({ length: 60 }, (_, minuteOption) => (
                    <button
                      // biome-ignore lint/suspicious/noArrayIndexKey: This array is not expected to change
                      key={minuteOption}
                      type='button'
                      className={cn(
                        'mb-0 cursor-pointer rounded-sm p-1 text-content-primary text-sm hover:bg-surface hover:text-content-primary disabled:pointer-events-none disabled:opacity-disabled',
                        minuteOption === minute &&
                          'bg-surface-hard font-bold text-content-primary hover:bg-surface-hard-hover',
                      )}
                      aria-pressed={minuteOption === minute}
                      onClick={() =>
                        updateDate(
                          displayDate ?? getNextAllowedDay(disabledDates),
                          hour,
                          minuteOption,
                        )
                      }
                      disabled={disabledMinutes.includes(minuteOption)}
                    >
                      {String(minuteOption).padStart(2, '0')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
