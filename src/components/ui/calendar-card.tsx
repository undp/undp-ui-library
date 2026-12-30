import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import * as React from 'react';
import {
  type CustomComponents,
  type DayButton,
  DayPicker,
  getDefaultClassNames,
} from 'react-day-picker';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const ORDINAL_ENDING = /(\d)(st|nd|rd|th)\b/;

function CalendarRoot({ rootRef, ...props }: React.ComponentProps<CustomComponents['Root']>) {
  return <div data-slot='calendar' ref={rootRef} {...props} />;
}

function CalendarChevron({
  className,
  orientation,
  ...props
}: React.ComponentProps<CustomComponents['Chevron']>) {
  const Icon =
    orientation === 'left'
      ? ChevronLeftIcon
      : orientation === 'right'
        ? ChevronRightIcon
        : ChevronDownIcon;
  return <Icon className={cn('size-6', className)} {...props} />;
}

function CalendarWeekNumber({
  children,
  ...props
}: React.ComponentProps<CustomComponents['WeekNumber']>) {
  return (
    <td {...props}>
      <div className='flex size-6 items-center justify-center text-center'>{children}</div>
    </td>
  );
}

/**
 * Shows a month on the page, where people choose one day, several days or a range of days.
 *
 * For a field that opens a calendar, use `DatePicker` or `DateRangePicker`.
 *
 * Set `mode` to `single`, `multiple` or `range`. Without it, people can't choose a day. Then use `selected` with `onSelect`. It is built on react-day-picker and takes all of its props. A part that you name in `classNames` loses the design system classes of that part.
 */
function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = 'label',
  buttonVariant = 'link',
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  /** Look of the buttons to the previous and the next month. It takes the variants of `Button`. */
  buttonVariant?: React.ComponentProps<typeof Button>['variant'];
}) {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        'group/calendar bg-surface-2xs in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent p-3',
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className,
      )}
      captionLayout={captionLayout}
      formatters={{
        formatMonthDropdown: (date) => date.toLocaleString('default', { month: 'short' }),
        ...formatters,
      }}
      classNames={{
        root: cn('w-fit', defaultClassNames.root),
        months: cn('relative flex flex-col gap-4 md:flex-row', defaultClassNames.months),
        month: cn('flex w-full flex-col gap-4', defaultClassNames.month),
        nav: cn(
          'absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1',
          defaultClassNames.nav,
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          'h-6 w-6 select-none p-0 aria-disabled:opacity-disabled',
          defaultClassNames.button_previous,
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          'h-6 w-6 select-none p-0 aria-disabled:opacity-disabled',
          defaultClassNames.button_next,
        ),
        month_caption: cn(
          'flex h-6 w-full items-center justify-center px-6',
          defaultClassNames.month_caption,
        ),
        dropdowns: cn(
          'flex h-6 w-full items-center justify-center gap-1.5 text-sm font-medium',
          defaultClassNames.dropdowns,
        ),
        dropdown_root: cn(
          'border-stroke has-focus:border-stroke has-focus:ring-ring has-focus:ring-[1px] relative border',
          defaultClassNames.dropdown_root,
        ),
        dropdown: cn('bg-surface absolute inset-0 opacity-0', defaultClassNames.dropdown),
        caption_label: cn(
          'select-none font-body font-normal',
          captionLayout === 'label'
            ? 'text-sm'
            : '[&>svg]:text-content-tertiary flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5',
          defaultClassNames.caption_label,
        ),
        month_grid: cn('w-full border-collapse', defaultClassNames.month_grid),
        weekdays: cn('flex', defaultClassNames.weekdays),
        weekday: cn(
          'text-content-tertiary flex-1 select-none rounded-md text-[0.8rem] font-normal',
          defaultClassNames.weekday,
        ),
        week: cn('mt-2 flex w-full', defaultClassNames.week),
        week_number_header: cn('w-6 select-none', defaultClassNames.week_number_header),
        week_number: cn(
          'text-content-tertiary select-none text-[0.8rem]',
          defaultClassNames.week_number,
        ),
        day: cn(
          'group/day relative flex items-center justify-center aspect-square h-8 w-8 select-none p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md',
          defaultClassNames.day,
        ),
        range_start: cn('bg-surface-hard rounded-l-full', defaultClassNames.range_start),
        range_middle: cn('rounded-none', defaultClassNames.range_middle),
        range_end: cn('bg-surface-hard rounded-r-full', defaultClassNames.range_end),
        today: cn(
          'border border-stroke-hover text-content-primary rounded-md data-[selected=true]:rounded-none',
          defaultClassNames.today,
        ),
        outside: cn(
          'text-content-disabled aria-selected:text-content-disabled',
          defaultClassNames.outside,
        ),
        disabled: cn('text-content-disabled', defaultClassNames.disabled),
        hidden: cn('invisible', defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: CalendarRoot,
        Chevron: CalendarChevron,
        DayButton: CalendarDayButton,
        WeekNumber: CalendarWeekNumber,
        ...components,
      }}
      {...props}
    />
  );
}

/** The button of one day. Use it in `components.DayButton` of a `Calendar` to add something to each day. */
function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const defaultClassNames = getDefaultClassNames();

  const ref = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  return (
    <Button
      ref={ref}
      variant='link'
      endIcon='none'
      data-day={day.date.toLocaleDateString()}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        'flex aspect-square h-8 w-8 flex-col gap-1 p-2 font-normal text-sm! leading-xs data-[range-end=true]:rounded-full data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-full data-[range-end=true]:bg-surface-md data-[range-middle=true]:bg-surface-sm data-[range-start=true]:bg-surface-hard data-[selected-single=true]:bg-surface-hard data-[selected-single=true]:font-bold data-[range-end=true]:text-content-primary data-[range-middle=true]:text-content-primary data-[range-start=true]:text-content-primary data-[selected-single=true]:text-content-primary group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border-stroke-2xl group-data-[focused=true]/day:ring-[1px] group-data-[focused=true]/day:ring-stroke-2xl/50 [&>span]:text-xs [&>span]:opacity-70',
        defaultClassNames.day,
        className,
      )}
      {...props}
      aria-label={props['aria-label']?.replace(ORDINAL_ENDING, '$1')}
      color={undefined}
    />
  );
}

export { Calendar, CalendarDayButton };
