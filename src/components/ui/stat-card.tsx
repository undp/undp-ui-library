import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import * as React from 'react';
import { H4, Metric, P } from '@/components/ui/typography';
import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';

const cardVariants = cva(
  'group block bg-surface box-border items-stretch p-8 transition-all duration-400',
  {
    variants: {
      /**
       * Background of the card on hover. Use `none` to turn it off, and also set `hoverColor='none'` on `StatCardValue` to turn off the hover effect of the number.
       * @default default
       */
      hoverColor: {
        default: 'hover:bg-card-hover-color',
        primary: 'hover:bg-primary',
        secondary: 'hover:bg-secondary',
        tertiary: 'hover:bg-tertiary',
        quaternary: 'hover:bg-quaternary',

        foreground: 'hover:bg-foreground',
        background: 'hover:bg-background',

        success: 'hover:bg-success',
        warning: 'hover:bg-warning',
        info: 'hover:bg-info',
        error: 'hover:bg-error',

        male: 'hover:bg-categorical-male',
        female: 'hover:bg-categorical-female',
        urban: 'hover:bg-categorical-urban',
        rural: 'hover:bg-categorical-rural',
        child: 'hover:bg-categorical-child',
        adolescent: 'hover:bg-categorical-adolescent',
        'young-adult': 'hover:bg-categorical-young-adult',
        adult: 'hover:bg-categorical-adult',
        'older-adult': 'hover:bg-categorical-older-adult',

        red: 'hover:bg-accent-red',
        orange: 'hover:bg-accent-orange',
        yellow: 'hover:bg-accent-yellow',
        lime: 'hover:bg-accent-lime',
        green: 'hover:bg-accent-green',
        teal: 'hover:bg-accent-teal',
        azure: 'hover:bg-accent-azure',
        blue: 'hover:bg-accent-blue',
        violet: 'hover:bg-accent-violet',
        pink: 'hover:bg-accent-pink',

        'sdg-1': 'hover:bg-sdg-1',
        'sdg-2': 'hover:bg-sdg-2',
        'sdg-3': 'hover:bg-sdg-3',
        'sdg-4': 'hover:bg-sdg-4',
        'sdg-5': 'hover:bg-sdg-5',
        'sdg-6': 'hover:bg-sdg-6',
        'sdg-7': 'hover:bg-sdg-7',
        'sdg-8': 'hover:bg-sdg-8',
        'sdg-9': 'hover:bg-sdg-9',
        'sdg-10': 'hover:bg-sdg-10',
        'sdg-11': 'hover:bg-sdg-11',
        'sdg-12': 'hover:bg-sdg-12',
        'sdg-13': 'hover:bg-sdg-13',
        'sdg-14': 'hover:bg-sdg-14',
        'sdg-15': 'hover:bg-sdg-15',
        'sdg-16': 'hover:bg-sdg-16',
        'sdg-17': 'hover:bg-sdg-17',

        none: '',
      } satisfies Record<
        | 'default'
        | 'none'
        | Exclude<
            ColorNameType<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
            'surface'
          >,
        string
      >,
      /**
       * Width of the card, as a part of the space it is in.
       * @default full
       */
      size: {
        sm: 'w-1/4',
        base: 'w-1/3',
        lg: 'w-1/2',
        xl: 'w-2/3',
        full: 'w-full',
      },
    },
    defaultVariants: {
      hoverColor: 'default',
      size: 'full',
    },
  },
);
type StatCardPropsType = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof cardVariants> & {
    /** Gives the look of the card to the one element inside it, instead of adding a `<div>`. Use it when the whole card is one link: put all parts of the card in that link, and no other link or button. Don't use it for a card with more than one link, or without a link. */
    asChild?: boolean;
  };

/**
 * Shows one important number with a short explanation.
 *
 * For up to four numbers in a dark band over the full width, use `StatsPanel`.
 *
 * Put a `StatCardValue`, a `StatCardTitle` and a `StatCardDescription` in it, in this order. To make the whole card a link, use `asChild` with a link inside.
 */
const StatCard = React.forwardRef<HTMLDivElement, StatCardPropsType>(
  ({ className, asChild = false, hoverColor, size, ...props }, ref) => {
    const Comp = asChild ? Slot.Root : 'div';
    return (
      <Comp ref={ref} className={cn(cardVariants({ size, hoverColor }), className)} {...props} />
    );
  },
);
StatCard.displayName = 'StatCard';

/** The number, as an outline that gets a colour on hover. It is an `h3` heading. */
const StatCardValue = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentPropsWithoutRef<typeof Metric>
>(({ color = 'default', hoverColor = 'default', ...props }, ref) => (
  <Metric ref={ref} color={color} hoverColor={hoverColor} {...props} />
));
StatCardValue.displayName = 'StatCardValue';

/** What the number is about. It is an `h4` heading. */
const StatCardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <H4 ref={ref} className={cn('text-content-primary', className)} {...props} />
));
StatCardTitle.displayName = 'StatCardTitle';

/** More about the number, such as the source and the year. */
const StatCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <P ref={ref} className={cn('text-content-primary', className)} {...props} />
));
StatCardDescription.displayName = 'StatCardDescription';

export { StatCard, StatCardDescription, StatCardTitle, StatCardValue };
