import { isAfter, isBefore, isSameDay, max, min } from 'date-fns';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import type { Matcher } from 'react-day-picker';
import { DateTimePicker } from './date-time-picker';

/**
 * Two fields next to each other, where people choose a day and time for the start and for the end.
 *
 * For days without times, use `DateRangePicker`. For one day with a time, use `DateTimePicker`.
 *
 * Use `defaultValue` if the fields can keep their own state, and `value` with `onValueChange` if you keep the state yourself. People can't choose an end before the start.
 */
export function DateTimeRangePicker({
  disabledDates,
  classNames,
  borderWeight,
  size,
  rounded,
  onValueChange,
  value,
  defaultValue,
  disabled,
}: {
  /**
   * Look of the border: `light` is thin and grey, `normal` is thick and dark.
   * @default normal
   */
  borderWeight?: 'light' | 'normal';
  /**
   * Height of the fields. The text stays the same size.
   * @default base
   */
  size?: 'sm' | 'base';
  /**
   * How round the corners are.
   * @default base
   */
  rounded?: 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  /**
   * Turns off both fields, so that people can't open the calendars.
   * @default false
   */
  disabled?: boolean;
  /** Classes for the parts of both fields: `popoverTrigger` for the field, `popoverTriggerIcon` for the icon in it and `popoverContent` for the panel with the calendar. */
  classNames?: {
    popoverTrigger?: string;
    popoverContent?: string;
    popoverTriggerIcon?: string;
  };
  /** Runs with both dates each time people change one of them. A date that isn't chosen yet is `undefined`. */
  onValueChange?: (dates?: { startDate?: Date; endDate?: Date }) => void;
  /** The chosen start and end. Use it with `onValueChange` if you keep the state yourself. `{}` clears both fields. */
  value?: {
    startDate?: Date;
    endDate?: Date;
  };
  /** The chosen start and end at the start, if the fields can keep their own state. */
  defaultValue?: {
    startDate?: Date;
    endDate?: Date;
  };
  /** Days that people can't choose, such as `{ before: new Date() }` or `{ dayOfWeek: [0, 6] }`. To turn off both fields, use `disabled`. */
  disabledDates?: Matcher | Matcher[];
}) {
  const [startDate, setStartDate] = useState<Date | undefined>(defaultValue?.startDate);
  const [endDate, setEndDate] = useState<Date | undefined>(defaultValue?.endDate);

  const startDateValue = value ? value.startDate : (startDate ?? defaultValue?.startDate);
  const endDateValue = value ? value.endDate : (endDate ?? defaultValue?.endDate);
  const disabledDays = disabledDates === undefined ? [] : [disabledDates].flat();

  return (
    <div className='flex w-full items-center gap-2'>
      <DateTimePicker
        onValueChange={(value) => {
          const nextStart = value && endDateValue ? min([value, endDateValue]) : value;
          setStartDate(nextStart);
          onValueChange?.({ startDate: nextStart, endDate: endDateValue });
        }}
        placeholder='Start date and time'
        aria-label={startDateValue && 'Start date and time'}
        rounded={rounded}
        disabled={disabled}
        borderWeight={borderWeight}
        size={size}
        classNames={classNames}
        value={startDateValue}
        disabledDates={[
          ...disabledDays,
          (date: Date) => (endDateValue ? isAfter(date, endDateValue) : false),
        ]}
        disabledHours={
          startDateValue && endDateValue && isSameDay(startDateValue, endDateValue)
            ? Array.from({ length: 24 }, (_, hour) => hour).filter(
                (hour) => hour > endDateValue.getHours(),
              )
            : []
        }
        disabledMinutes={
          startDateValue &&
          endDateValue &&
          isSameDay(startDateValue, endDateValue) &&
          startDateValue.getHours() === endDateValue.getHours()
            ? Array.from({ length: 60 }, (_, minute) => minute).filter(
                (minute) => minute > endDateValue.getMinutes(),
              )
            : []
        }
      />
      <div className='size-4 text-content-secondary'>
        <ArrowRight size={16} />
      </div>
      <DateTimePicker
        onValueChange={(value) => {
          const nextEnd = value && startDateValue ? max([value, startDateValue]) : value;
          setEndDate(nextEnd);
          onValueChange?.({ startDate: startDateValue, endDate: nextEnd });
        }}
        placeholder='End date and time'
        aria-label={endDateValue && 'End date and time'}
        rounded={rounded}
        disabled={disabled}
        borderWeight={borderWeight}
        size={size}
        classNames={classNames}
        value={endDateValue}
        disabledDates={[
          ...disabledDays,
          (date: Date) =>
            startDateValue
              ? isBefore(date, startDateValue) && !isSameDay(date, startDateValue)
              : false,
        ]}
        disabledHours={
          startDateValue && endDateValue && isSameDay(startDateValue, endDateValue)
            ? Array.from({ length: 24 }, (_, hour) => hour).filter(
                (hour) => hour < startDateValue.getHours(),
              )
            : []
        }
        disabledMinutes={
          startDateValue &&
          endDateValue &&
          isSameDay(startDateValue, endDateValue) &&
          startDateValue?.getHours() === endDateValue?.getHours()
            ? Array.from({ length: 60 }, (_, minute) => minute).filter(
                (minute) => minute < startDateValue.getMinutes(),
              )
            : []
        }
      />
    </div>
  );
}
