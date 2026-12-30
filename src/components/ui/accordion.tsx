import { cva, type VariantProps } from 'class-variance-authority';
import { ChevronDown } from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import React from 'react';
import type { ColorName } from '@/lib/colors';
import { cn } from '@/lib/utils';

const accordionVariants = cva('', {
  variants: {
    /**
     * Look of the items: `primary` are grey blocks with space between them, `secondary` is one grey block with lines, `tertiary` has only lines and `quaternary` has neither, with the arrow before the title.
     * @default primary
     */
    variant: {
      primary: 'bg-surface text-content-primary mb-4 px-4 py-1 border-b-0',
      secondary: 'bg-surface text-content-primary mb-0 px-4 py-1 border-b  last:border-b-0',
      tertiary: 'bg-transparent text-content-primary mb-0 py-2 px-0 border-b',
      quaternary: 'bg-transparent text-content-primary mb-0 py-0 px-0 border-b-0',
    },
    /**
     * Light text and lines, for a dark background. Use it with `tertiary` or `quaternary`, because the other two have a light background of their own.
     * @default false
     */
    reverse: { true: 'border-b-background/70', false: 'border-b-stroke' },
  },
  defaultVariants: { variant: 'primary', reverse: false },
});

const accordionTitleVariants = cva(
  'flex flex-1 items-center transition-all text-left [&[data-state=open]>svg]:rotate-180',
  {
    variants: {
      variant: {
        primary: 'font-normal text-xl justify-between',
        secondary: 'font-normal text-base justify-between',
        tertiary: 'font-normal text-2xl justify-between',
        quaternary: 'font-bold text-base gap-3',
      },
      reverse: { true: 'text-content-reverse', false: 'text-content-primary' },
    },
    defaultVariants: { variant: 'primary' },
  },
);

const accordionContentVariants = cva(
  'overflow-hidden text-base data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
  {
    variants: {
      variant: {
        primary: 'my-3.5',
        secondary: 'my-3.5',
        tertiary: 'my-3.5 px-3.5',
        quaternary: 'my-3.5 p-0',
      },
      reverse: { true: 'text-content-reverse', false: 'text-content-primary' },
    },
    defaultVariants: { variant: 'primary', reverse: false },
  },
);

const chevronVariants = cva('h-6 w-6 shrink-0 transition-transform duration-200', {
  variants: {
    /**
     * Colour of the arrow, such as `primary` or `sdg-5`.
     * @default primary
     */
    color: {
      primary: 'text-primary',
      secondary: 'text-secondary',
      tertiary: 'text-tertiary',
      quaternary: 'text-quaternary',
      background: 'text-background',
      foreground: 'text-foreground',
      surface: 'text-surface',
      error: 'text-error',
      warning: 'text-warning',
      info: 'text-info',
      success: 'text-success',

      male: 'text-categorical-male',
      female: 'text-categorical-female',
      urban: 'text-categorical-urban',
      rural: 'text-categorical-rural',
      child: 'text-categorical-child',
      adolescent: 'text-categorical-adolescent',
      'young-adult': 'text-categorical-young-adult',
      adult: 'text-categorical-adult',
      'older-adult': 'text-categorical-older-adult',

      red: 'text-accent-red',
      orange: 'text-accent-orange',
      yellow: 'text-accent-yellow',
      lime: 'text-accent-lime',
      green: 'text-accent-green',
      teal: 'text-accent-teal',
      azure: 'text-accent-azure',
      blue: 'text-accent-blue',
      violet: 'text-accent-violet',
      pink: 'text-accent-pink',

      'sdg-1': 'text-sdg-1',
      'sdg-2': 'text-sdg-2',
      'sdg-3': 'text-sdg-3',
      'sdg-4': 'text-sdg-4',
      'sdg-5': 'text-sdg-5',
      'sdg-6': 'text-sdg-6',
      'sdg-7': 'text-sdg-7',
      'sdg-8': 'text-sdg-8',
      'sdg-9': 'text-sdg-9',
      'sdg-10': 'text-sdg-10',
      'sdg-11': 'text-sdg-11',
      'sdg-12': 'text-sdg-12',
      'sdg-13': 'text-sdg-13',
      'sdg-14': 'text-sdg-14',
      'sdg-15': 'text-sdg-15',
      'sdg-16': 'text-sdg-16',
      'sdg-17': 'text-sdg-17',
    } satisfies Record<
      ColorName<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
      string
    >,
  },
  defaultVariants: {
    color: 'primary',
  },
});
const AccordionContext = React.createContext<{
  variant?: 'primary' | 'secondary' | 'tertiary' | 'quaternary' | null;
  reverse?: boolean | null;
  color: VariantProps<typeof chevronVariants>['color'];
} | null>(null);

type AccordionProps = React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root> &
  VariantProps<typeof accordionVariants> &
  VariantProps<typeof chevronVariants>;

/**
 * A list of titles that show their content when people click them, such as frequently asked questions.
 *
 * To show one part at a time without a list, use `Tabs`.
 *
 * Put an `AccordionItem` in it for each title. With `type='single'`, one item is open at a time, and people can only close it again if you set `collapsible`. With `type='multiple'`, any number can be open. Use `defaultValue` to open items at the start, or `value` with `onValueChange` if you keep the state yourself.
 */
const Accordion = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Root>,
  AccordionProps
>(({ variant, color, reverse, children, ...props }, ref) => {
  return (
    <AccordionContext.Provider value={{ variant, color, reverse }}>
      <AccordionPrimitive.Root ref={ref} {...props}>
        {children}
      </AccordionPrimitive.Root>
    </AccordionContext.Provider>
  );
});
Accordion.displayName = AccordionPrimitive.Root.displayName;

/** One title with its content. It needs a `value` that no other item has. */
const AccordionItem = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => {
  const context = React.useContext(AccordionContext);

  const combinedClasses = cn(
    accordionVariants({ variant: context?.variant, reverse: context?.reverse }),
    className,
  );
  return (
    <AccordionPrimitive.Item {...props} ref={ref} className={cn(combinedClasses, className)} />
  );
});
AccordionItem.displayName = 'AccordionItem';

/** The title that opens and closes the item. It is an `h3` heading with a button in it. */
const AccordionTrigger = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => {
  const context = React.useContext(AccordionContext);
  return (
    <AccordionPrimitive.Header className='my-4 flex'>
      <AccordionPrimitive.Trigger
        {...props}
        ref={ref}
        className={cn(
          accordionTitleVariants({ variant: context?.variant, reverse: context?.reverse }),
          className,
        )}
      >
        {context?.variant === 'quaternary' ? (
          <>
            <ChevronDown className={chevronVariants({ color: context?.color })} />
            {children}
          </>
        ) : (
          <>
            {children}
            <ChevronDown className={chevronVariants({ color: context?.color })} />
          </>
        )}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
});
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

/** The content of an item. It is only in the page while the item is open. */
const AccordionContent = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => {
  const context = React.useContext(AccordionContext);
  return (
    <AccordionPrimitive.Content
      {...props}
      ref={ref}
      className={cn(
        accordionContentVariants({ variant: context?.variant, reverse: context?.reverse }),
        className,
      )}
    >
      {children}
    </AccordionPrimitive.Content>
  );
});
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
