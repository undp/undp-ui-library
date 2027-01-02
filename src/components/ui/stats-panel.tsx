import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { H4, Metric, P } from '@/components/ui/typography';
import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';

/**
 * Shows up to four important numbers next to each other in a dark band over the full width.
 *
 * For numbers between other content, use `StatCard`.
 *
 * Put a `StatsPanelCard` in it for each number. The cards are under each other in a small space, and next to each other in a large one.
 */
const StatsPanel = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        '@container flex w-full flex-wrap items-stretch justify-start gap-0 bg-surface-2xl',
        className,
      )}
      {...props}
    />
  ),
);
StatsPanel.displayName = 'StatsPanel';

const hoverBGVariants = cva(
  'w-full h-full absolute inset-0 top-0 left-0 transition-all opacity-0 duration-400 ease-[cubic-bezier(0.64,0.05,0.35,1.05)] group-hover:opacity-100',
  {
    variants: {
      /** Colour that rises from the bottom of the card on hover. */
      hoverColor: {
        default:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--card-hover-color)_80%,_transparent),_transparent_140%)]',
        primary:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--primary)_80%,_transparent),_transparent_140%)]',
        secondary:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--secondary)_80%,_transparent),_transparent_140%)]',
        tertiary:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--tertiary)_80%,_transparent),_transparent_140%)]',
        quaternary:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--quaternary)_80%,_transparent),_transparent_140%)]',

        info: 'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--info)_80%,_transparent),_transparent_140%)]',
        success:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--success)_80%,_transparent),_transparent_140%)]',
        warning:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--warning)_80%,_transparent),_transparent_140%)]',
        error:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--error)_80%,_transparent),_transparent_140%)]',

        background:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--background)_80%,_transparent),_transparent_140%)]',
        foreground:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--foreground)_80%,_transparent),_transparent_140%)]',

        red: 'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--accent-red)_80%,_transparent),_transparent_140%)]',
        orange:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--accent-orange)_80%,_transparent),_transparent_140%)]',
        yellow:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--accent-yellow)_80%,_transparent),_transparent_140%)]',
        lime: 'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--accent-lime)_80%,_transparent),_transparent_140%)]',
        green:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--accent-green)_80%,_transparent),_transparent_140%)]',
        teal: 'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--accent-teal)_80%,_transparent),_transparent_140%)]',
        azure:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--accent-azure)_80%,_transparent),_transparent_140%)]',
        blue: 'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--accent-blue)_80%,_transparent),_transparent_140%)]',
        violet:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--accent-violet)_80%,_transparent),_transparent_140%)]',
        pink: 'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--accent-pink)_80%,_transparent),_transparent_140%)]',

        male: 'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--categorical-male)_80%,_transparent),_transparent_140%)]',
        female:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--categorical-female)_80%,_transparent),_transparent_140%)]',
        urban:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--categorical-urban)_80%,_transparent),_transparent_140%)]',
        rural:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--categorical-rural)_80%,_transparent),_transparent_140%)]',
        child:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--categorical-child)_80%,_transparent),_transparent_140%)]',
        adolescent:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--categorical-adolescent)_80%,_transparent),_transparent_140%)]',
        'young-adult':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--categorical-young-adult)_80%,_transparent),_transparent_140%)]',
        adult:
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--categorical-adult)_80%,_transparent),_transparent_140%)]',
        'older-adult':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--categorical-older-adult)_80%,_transparent),_transparent_140%)]',

        'sdg-1':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-1)_80%,_transparent),_transparent_140%)]',
        'sdg-2':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-2)_80%,_transparent),_transparent_140%)]',
        'sdg-3':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-3)_80%,_transparent),_transparent_140%)]',
        'sdg-4':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-4)_80%,_transparent),_transparent_140%)]',
        'sdg-5':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-5)_80%,_transparent),_transparent_140%)]',
        'sdg-6':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-6)_80%,_transparent),_transparent_140%)]',
        'sdg-7':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-7)_80%,_transparent),_transparent_140%)]',
        'sdg-8':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-8)_80%,_transparent),_transparent_140%)]',
        'sdg-9':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-9)_80%,_transparent),_transparent_140%)]',
        'sdg-10':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-10)_80%,_transparent),_transparent_140%)]',
        'sdg-11':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-11)_80%,_transparent),_transparent_140%)]',
        'sdg-12':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-12)_80%,_transparent),_transparent_140%)]',
        'sdg-13':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-13)_80%,_transparent),_transparent_140%)]',
        'sdg-14':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-14)_80%,_transparent),_transparent_140%)]',
        'sdg-15':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-15)_80%,_transparent),_transparent_140%)]',
        'sdg-16':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-16)_80%,_transparent),_transparent_140%)]',
        'sdg-17':
          'bg-[linear-gradient(0deg,_color-mix(in_srgb,_var(--sdg-17)_80%,_transparent),_transparent_140%)]',
      } satisfies Record<
        | 'default'
        | Exclude<
            ColorNameType<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
            'surface'
          >,
        string
      >,
    },
    defaultVariants: {
      hoverColor: 'default',
    },
  },
);

interface StatsPanelCardPropsType extends React.HTMLAttributes<HTMLDivElement> {
  /** Address of an image that shows behind the text on hover, under the `hoverColor`. */
  hoverImage?: string;
}

/** One number with its text. It takes a quarter of a wide panel. */
const StatsPanelCard = React.forwardRef<
  HTMLDivElement,
  VariantProps<typeof hoverBGVariants> & StatsPanelCardPropsType
>(({ className, hoverColor = 'default', hoverImage, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'group relative box-border flex @2xl:min-h-196.75 min-h-94.5 @2xl:w-1/2 @3xl:w-1/4 w-full items-center bg-foreground-soft px-16',
      className,
    )}
    {...props}
  >
    {hoverImage && (
      <img
        alt=''
        src={hoverImage}
        className='absolute top-0 left-0 h-full w-full object-cover opacity-0 transition-all duration-300 group-hover:opacity-100'
      />
    )}
    <div className={hoverBGVariants({ hoverColor })} />
    <div className='relative z-5 flex flex-col'>{children}</div>
  </div>
));

StatsPanelCard.displayName = 'StatsPanelCard';

/** The number, as an outline that gets a colour on hover. It is an `h3` heading. */
const StatsPanelCardValue = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentPropsWithoutRef<typeof Metric>
>(({ color = 'reverse', hoverColor = 'default', ...props }, ref) => (
  <Metric ref={ref} color={color} hoverColor={hoverColor} {...props} />
));

StatsPanelCardValue.displayName = 'StatsPanelCardValue';

/** What the number is about. It is an `h4` heading. */
const StatsPanelCardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <H4
    ref={ref}
    className={cn(
      'text-white transition-all duration-400 group-hover:text-content-primary',
      className,
    )}
    {...props}
  />
));

StatsPanelCardTitle.displayName = 'StatsPanelCardTitle';

/** More about the number, such as the source and the year. */
const StatsPanelCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <P
    ref={ref}
    className={cn(
      '@2xl:h-25 h-auto text-white transition-all duration-400 group-hover:text-content-primary',
      className,
    )}
    {...props}
  />
));

StatsPanelCardDescription.displayName = 'StatsPanelCardDescription';

export {
  StatsPanel,
  StatsPanelCard,
  StatsPanelCardDescription,
  StatsPanelCardTitle,
  StatsPanelCardValue,
};
