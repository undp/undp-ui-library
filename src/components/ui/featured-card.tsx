import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';

const featuredCardVariants = cva('items-stretch flex flex-col justify-between items-stretch', {
  variants: {
    /**
     * Background of the card. It also sets a text colour. It does nothing with `bgImage`.
     * @default background
     */
    backgroundColor: {
      transparent: 'bg-transparent text-content-primary',
      background: 'bg-background hover:bg-surface text-content-primary',
      'background-soft': 'bg-background-soft hover:bg-surface-hover text-content-primary',
      foreground: 'bg-foreground hover:bg-surface-3xl text-content-reverse',
      'foreground-soft': 'bg-foreground-soft hover:bg-surface-3xl text-content-reverse',
      surface: 'bg-surface hover:bg-surface-hover text-content-primary',
      'surface-xl': 'bg-surface-xl hover:bg-surface-2xl text-content-reverse ',
      'surface-2xl': 'bg-surface-2xl hover:bg-surface-3xl text-content-reverse ',
      'surface-3xl': 'bg-surface-3xl hover:bg-surface-4xl text-content-reverse ',
      primary: 'bg-primary hover:bg-primary-hover text-content-reverse',
      secondary: 'bg-secondary hover:bg-secondary-hover text-content-reverse',
      tertiary: 'bg-tertiary hover:bg-tertiary-hover text-content-reverse',
      quaternary: 'bg-quaternary hover:bg-quaternary-hover text-content-primary',
      success: 'bg-success hover:bg-success-hover text-content-reverse',
      error: 'bg-error hover:bg-error-hover text-content-reverse',
      warning: 'bg-warning hover:bg-warning-hover text-content-primary',
      info: 'bg-info hover:bg-info-hover text-content-reverse',

      'sdg-1': 'bg-sdg-1 hover:bg-sdg-1-hover text-content-reverse',
      'sdg-2': 'bg-sdg-2 hover:bg-sdg-2-hover text-content-reverse',
      'sdg-3': 'bg-sdg-3 hover:bg-sdg-3-hover text-content-reverse',
      'sdg-4': 'bg-sdg-4 hover:bg-sdg-4-hover text-content-reverse',
      'sdg-5': 'bg-sdg-5 hover:bg-sdg-5-hover text-content-reverse',
      'sdg-6': 'bg-sdg-6 hover:bg-sdg-6-hover text-content-reverse',
      'sdg-7': 'bg-sdg-7 hover:bg-sdg-7-hover text-content-reverse',
      'sdg-8': 'bg-sdg-8 hover:bg-sdg-8-hover text-content-reverse',
      'sdg-9': 'bg-sdg-9 hover:bg-sdg-9-hover text-content-reverse',
      'sdg-10': 'bg-sdg-10 hover:bg-sdg-10-hover text-content-reverse',
      'sdg-11': 'bg-sdg-11 hover:bg-sdg-11-hover text-content-reverse',
      'sdg-12': 'bg-sdg-12 hover:bg-sdg-12-hover text-content-reverse',
      'sdg-13': 'bg-sdg-13 hover:bg-sdg-13-hover text-content-reverse',
      'sdg-14': 'bg-sdg-14 hover:bg-sdg-14-hover text-content-reverse',
      'sdg-15': 'bg-sdg-15 hover:bg-sdg-15-hover text-content-reverse',
      'sdg-16': 'bg-sdg-16 hover:bg-sdg-16-hover text-content-reverse',
      'sdg-17': 'bg-sdg-17 hover:bg-sdg-17-hover text-content-reverse',

      male: 'bg-categorical-male hover:bg-categorical-male-hover text-content-reverse',
      female: 'bg-categorical-female hover:bg-categorical-female-hover text-content-reverse',
      urban: 'bg-categorical-urban hover:bg-categorical-urban-hover text-content-reverse',
      rural: 'bg-categorical-rural hover:bg-categorical-rural-hover text-content-reverse',
      child: 'bg-categorical-child hover:bg-categorical-child-hover text-content-reverse',
      adolescent:
        'bg-categorical-adolescent hover:bg-categorical-adolescent-hover text-content-reverse',
      'young-adult':
        'bg-categorical-young-adult hover:bg-categorical-young-adult-hover text-content-reverse',
      adult: 'bg-categorical-adult hover:bg-categorical-adult-hover text-content-reverse',
      'older-adult':
        'bg-categorical-older-adult hover:bg-categorical-older-adult-hover text-content-reverse',

      red: 'bg-accent-red hover:bg-accent-red-hover text-content-reverse',
      orange: 'bg-accent-orange hover:bg-accent-orange-hover text-content-reverse',
      yellow: 'bg-accent-yellow hover:bg-accent-yellow-hover text-content-reverse',
      lime: 'bg-accent-lime hover:bg-accent-lime-hover text-content-reverse',
      green: 'bg-accent-green hover:bg-accent-green-hover text-content-reverse',
      teal: 'bg-accent-teal hover:bg-accent-teal-hover text-content-reverse',
      azure: 'bg-accent-azure hover:bg-accent-azure-hover text-content-reverse',
      blue: 'bg-accent-blue hover:bg-accent-blue-hover text-content-reverse',
      violet: 'bg-accent-violet hover:bg-accent-violet-hover text-content-reverse',
      pink: 'bg-accent-pink hover:bg-accent-pink-hover text-content-reverse',
    } satisfies Record<
      | 'transparent'
      | 'background-soft'
      | 'foreground-soft'
      | Exclude<
          ColorNameType<
            'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface' | 'surfaceShades'
          >,
          'surface-2xs' | 'surface-xs' | 'surface-sm' | 'surface-md' | 'surface-lg' | 'surface-4xl'
        >,
      string
    >,
    /**
     * Width of the card, as a part of the space it is in.
     * @default full
     */
    size: {
      xs: 'w-1/4',
      sm: 'w-1/3',
      base: 'w-1/2',
      lg: 'w-2/3',
      xl: 'w-3/4',
      full: 'w-full',
    },
  },
  defaultVariants: {
    size: 'full',
    backgroundColor: 'background',
  },
});
const featuredCardImageVariants = cva(
  'relative isolate flex flex-col items-stretch justify-between bg-cover bg-center transition-all duration-200 before:content-[""] before:absolute before:inset-0 before:-z-10 before:bg-[image:var(--bg-image)] before:bg-cover before:bg-center before:grayscale before:transition-[filter] before:duration-250 hover:before:grayscale-0 hover:text-background [&_button[data-variant=outline],&_button[data-variant=text],&_button[data-variant=link]]:!text-inherit',
  {
    variants: {
      size: {
        xs: 'w-1/4',
        sm: 'w-1/3',
        base: 'w-1/2',
        lg: 'w-2/3',
        xl: 'w-3/4',
        full: 'w-full',
      },
    },
    defaultVariants: {
      size: 'full',
    },
  },
);

interface FeaturedCardPropsType
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof featuredCardVariants> {
  /** Address of an image for the background. It is grey under a light layer until people hover over the card. */
  bgImage?: string;
  /**
   * Changes the background when people hover over the card, except with `transparent`. With `bgImage`, the image gets its colours and the text turns light. `false` turns this off. Only use it when the whole card is a link, is inside a button, or reacts to the mouse in another way.
   */
  hasHoverColor?: boolean;
}

/**
 * Highlights one item with a large title, on a colour or an image.
 *
 * For a list of items with an image each, use `Card`. For a document, use `ResourceCard`. For a number, use `StatCard`.
 *
 * Put a `FeaturedCardTag`, a `FeaturedCardTitle`, a `FeaturedCardDescription` and a `FeaturedCardFooter` in it. All of them are optional.
 */
const FeaturedCard = React.forwardRef<HTMLDivElement, FeaturedCardPropsType>(
  (
    { className, bgImage, hasHoverColor = true, size, backgroundColor, children, style, ...props },
    ref,
  ) => {
    const variants = bgImage
      ? featuredCardImageVariants({ size })
      : featuredCardVariants({ size, backgroundColor });
    const classes = cn(
      hasHoverColor ? ['group', variants] : variants.replace(/hover:\S+/g, ''),
      className,
    );
    return bgImage ? (
      <div
        ref={ref}
        className={classes}
        style={
          {
            ...style,
            '--bg-image': `url("${bgImage}")`,
          } as React.CSSProperties
        }
        {...props}
      >
        <div className='absolute inset-x-0 bottom-0 -z-1 h-full bg-[linear-gradient(180deg,rgba(247,247,247,0.8)_0%,rgba(247,247,247,0.98)_72.62%)] opacity-100 transition-opacity duration-250 ease-in-out group-hover:opacity-0' />
        <div className='absolute inset-0 -z-1 bg-[linear-gradient(180deg,rgba(20,20,24,0)_0%,rgba(20,20,24,0.7)_30%,rgba(20,20,24,0.9)_100%)] opacity-0 transition-opacity duration-250 ease-in-out group-hover:opacity-100' />
        {children}
      </div>
    ) : (
      <div ref={ref} className={classes} style={style} {...props}>
        {children}
      </div>
    );
  },
);
FeaturedCard.displayName = 'FeaturedCard';

/** Links or buttons at the bottom of the card. */
const FeaturedCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-wrap gap-4 pr-6 pb-6 pl-6', className)} {...props} />
  ),
);
FeaturedCardFooter.displayName = 'FeaturedCardFooter';

/** A short label at the top, such as the topic. */
const FeaturedCardTag = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'card-tag mt-0 mb-0 flex gap-2 pt-4 pr-6 pl-6 font-body font-bold text-xs uppercase leading-xs md:mb-0',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
FeaturedCardTag.displayName = 'FeaturedCardTag';

/** The title. It is not a heading for screen readers: put a heading in it if the page needs one. */
const FeaturedCardTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'm-0 mt-8 mb-3 flex grow flex-col justify-end gap-2 pr-6 pl-6 font-body font-normal text-h4-responsive',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
FeaturedCardTitle.displayName = 'FeaturedCardTitle';

/** One or two sentences under the title. */
const FeaturedCardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'mt-0 pt-0 pr-6 pb-6 pl-6 font-body text-sm leading-base lg:text-base',
      className,
    )}
    {...props}
  >
    {children}
  </div>
));
FeaturedCardDescription.displayName = 'FeaturedCardDescription';

export {
  FeaturedCard,
  FeaturedCardDescription,
  FeaturedCardFooter,
  FeaturedCardTag,
  FeaturedCardTitle,
};
