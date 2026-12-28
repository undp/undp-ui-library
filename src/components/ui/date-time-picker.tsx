import { cva, type VariantProps } from 'class-variance-authority';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import type { Matcher, PropsSingle } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { Calendar } from './calendar-card';
import { Popover, PopoverContent, PopoverTrigger } from './popover';
import { Separator } from './separator';

type SingleCalendarProps = Omit<PropsSingle, 'mode'>;

const dateTimePickerVariants = cva(
  'w-full flex items-center gap-2 h-auto bg-background rounded-base text-content-primary text-base transition-colors focus-visible:outline-hidden focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-disabled placeholder:text-content-placeholder',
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

export function DateTimePicker({
  selected,
  onSelect,
  disablePopover,
  rounded,
  disabled,
  classNames,
  variant,
  inputSize,
  onValueChange,
  disabledHours = [],
  disabledMinutes = [],
  placeholder = 'Pick a date and time',
  ...props
}: SingleCalendarProps &
  VariantProps<typeof dateTimePickerVariants> & {
    disablePopover?: boolean;
    classNames?: {
      popoverTrigger?: string;
      popoverContent?: string;
      popoverTriggerIcon?: string;
    };
    onValueChange?: (date?: Date) => void;
    disabledHours?: number[];
    disabledMinutes?: number[];
    disabled?: Matcher | Matcher[];
    placeholder?: string;
  }) {
  const [date, setDate] = useState(selected);
  const [prevSelected, setPrevSelected] = useState(selected);
  if (selected !== prevSelected) {
    setPrevSelected(selected);
    setDate(selected);
  }
  const displayDate = selected ?? date;
  const hour = displayDate?.getHours() ?? 0;
  const minute = displayDate?.getMinutes() ?? 0;
  const updateDate = (day: Date, nextHour: number, nextMinute: number) => {
    const nextDate = new Date(day);
    nextDate.setHours(nextHour, nextMinute, 0, 0);
    setDate(nextDate);
    onValueChange?.(nextDate);
  };
  return (
    <Popover>
      <PopoverTrigger
        disabled={disablePopover}
        className={cn(
          dateTimePickerVariants({ inputSize, variant, rounded }),
          classNames?.popoverTrigger,
        )}
      >
        <CalendarIcon
          className={cn('size-4 text-content-placeholder', classNames?.popoverTriggerIcon)}
        />
        {displayDate ? (
          <p className='p-0 font-body text-content-primary'>
            {format(displayDate, 'MMM d, yyyy HH:mm')}
          </p>
        ) : (
          <p className='p-0 font-body text-content-placeholder'>{placeholder}</p>
        )}
      </PopoverTrigger>
      <PopoverContent className={cn('w-auto p-0', classNames?.popoverContent)} align='start'>
        <div className='flex items-stretch gap-0'>
          <Calendar
            mode='single'
            defaultMonth={displayDate}
            selected={displayDate}
            onSelect={(selectedDate, triggerDate, modifiers, event) => {
              if (!selectedDate) return;
              onSelect?.(selectedDate, triggerDate, modifiers, event);
              updateDate(selectedDate, hour, minute);
            }}
            disabled={disabled}
            {...props}
          />
          <Separator orientation='vertical' color='surface-lg' />
          <div className='flex min-h-0 flex-1 flex-col items-stretch gap-4 bg-surface-2xs px-2 pt-2'>
            <p className='mb-0 flex h-7 items-center justify-center text-content-primary text-sm'>
              {String(hour).padStart(2, '0')}:{String(minute).padStart(2, '0')}
            </p>
            <div className='relative min-h-0 w-33.75 flex-1 pb-1'>
              <div className='absolute inset-0 flex min-h-0 w-fit gap-0.5'>
                <div className='undp-scrollbar flex min-h-0 flex-col items-center gap-1.5 overflow-y-auto overflow-x-hidden px-4'>
                  <p className='sticky top-0 mb-0 bg-surface font-bold text-content-primary text-sm'>
                    HH
                  </p>
                  {Array.from({ length: 24 }, (_, i) => (
                    <button
                      // biome-ignore lint/suspicious/noArrayIndexKey: This array is not expected to change
                      key={i}
                      type='button'
                      className={cn(
                        'mb-0 cursor-pointer rounded-sm p-1 text-content-primary text-sm hover:bg-surface hover:text-content-primary disabled:pointer-events-none disabled:opacity-disabled',
                        i === hour &&
                          'bg-surface-hard font-bold text-content-primary hover:bg-surface-hard-hover',
                      )}
                      onClick={() => updateDate(displayDate ?? new Date(), i, minute)}
                      disabled={disabledHours.includes(i)}
                    >
                      {String(i).padStart(2, '0')}
                    </button>
                  ))}
                </div>
                <div className='overflow-x-hidden! undp-scrollbar flex min-h-0 flex-col items-center gap-1.5 overflow-y-auto px-4'>
                  <p className='sticky top-0 mb-0 bg-surface font-bold text-content-primary text-sm'>
                    MM
                  </p>
                  {Array.from({ length: 60 }, (_, i) => (
                    <button
                      // biome-ignore lint/suspicious/noArrayIndexKey: This array is not expected to change
                      key={i}
                      type='button'
                      className={cn(
                        'mb-0 cursor-pointer rounded-sm p-1 text-content-primary text-sm hover:bg-surface hover:text-content-primary disabled:pointer-events-none disabled:opacity-disabled',
                        i === minute &&
                          'bg-surface-hard font-bold text-content-primary hover:bg-surface-hard-hover',
                      )}
                      onClick={() => updateDate(displayDate ?? new Date(), hour, i)}
                      disabled={disabledMinutes.includes(i)}
                    >
                      {String(i).padStart(2, '0')}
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
