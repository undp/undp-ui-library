import { isAfter, isBefore, isSameDay, max, min } from 'date-fns';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import type { Matcher } from 'react-day-picker';
import { DateTimePicker } from './date-time-picker';

export function DateTimeRangePicker({
  disablePopover,
  classNames,
  variant,
  inputSize,
  rounded,
  onValueChange,
  defaultValue,
  disabled,
}: {
  variant?: 'light' | 'normal';
  inputSize?: 'sm' | 'base';
  rounded?: 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  classNames?: {
    popoverTrigger?: string;
    popoverContent?: string;
    popoverTriggerIcon?: string;
  };
  onValueChange?: (dates?: { startDate?: Date; endDate?: Date }) => void;
  defaultValue?: {
    startDate?: Date;
    endDate?: Date;
  };
  disablePopover?: boolean;
  disabled?: Matcher | Matcher[];
}) {
  const [startDate, setStartDate] = useState<Date | undefined>(defaultValue?.startDate);
  const [endDate, setEndDate] = useState<Date | undefined>(defaultValue?.endDate);

  const startDateValue = startDate ?? defaultValue?.startDate;
  const endDateValue = endDate ?? defaultValue?.endDate;
  const disabledDays = disabled === undefined ? [] : [disabled].flat();

  return (
    <div className='flex w-full items-center gap-2'>
      <DateTimePicker
        onValueChange={(value) => {
          const nextStart = value && endDateValue ? min([value, endDateValue]) : value;
          setStartDate(nextStart);
          onValueChange?.({ startDate: nextStart, endDate: endDateValue });
        }}
        placeholder='Start date and time'
        rounded={rounded}
        disablePopover={disablePopover}
        variant={variant}
        inputSize={inputSize}
        classNames={classNames}
        selected={startDateValue}
        disabled={[
          ...disabledDays,
          (date: Date) => (endDateValue ? isAfter(date, endDateValue) : false),
        ]}
        disabledHours={
          startDateValue && endDateValue && isSameDay(startDateValue, endDateValue)
            ? Array.from({ length: 24 }, (_, i) => i).filter(
                (hour) => hour > endDateValue.getHours(),
              )
            : []
        }
        disabledMinutes={
          startDateValue &&
          endDateValue &&
          isSameDay(startDateValue, endDateValue) &&
          startDateValue.getHours() === endDateValue.getHours()
            ? Array.from({ length: 60 }, (_, i) => i).filter(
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
        rounded={rounded}
        disablePopover={disablePopover}
        variant={variant}
        inputSize={inputSize}
        classNames={classNames}
        selected={endDateValue}
        disabled={[
          ...disabledDays,
          (date: Date) =>
            startDateValue
              ? isBefore(date, startDateValue) && !isSameDay(date, startDateValue)
              : false,
        ]}
        disabledHours={
          startDateValue && endDateValue && isSameDay(startDateValue, endDateValue)
            ? Array.from({ length: 24 }, (_, i) => i).filter(
                (hour) => hour < startDateValue.getHours(),
              )
            : []
        }
        disabledMinutes={
          startDateValue &&
          endDateValue &&
          isSameDay(startDateValue, endDateValue) &&
          startDateValue?.getHours() === endDateValue?.getHours()
            ? Array.from({ length: 60 }, (_, i) => i).filter(
                (minute) => minute < startDateValue.getMinutes(),
              )
            : []
        }
      />
    </div>
  );
}
