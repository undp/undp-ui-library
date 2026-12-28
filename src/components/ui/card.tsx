import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import type { ColorName } from '@/lib/colors';
import { cn } from '@/lib/utils';

const cardVariants = cva('flex flex-col justify-between items-stretch group', {
  variants: {
    variant: {
      'with-image': '[&_.card-tag]:pb-[26px]',
      'without-image': '[&_.card-tag]:pb-4',
    },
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

      primary: 'bg-primary hover:bg-primary-hover text-content-reverse',
      secondary: 'bg-secondary hover:bg-secondary-hover text-content-reverse',
      tertiary: 'bg-tertiary hover:bg-tertiary-hover text-content-reverse',
      quaternary: 'bg-quaternary hover:bg-quaternary-hover text-content-primary',

      success: 'bg-success hover:bg-success-hover text-content-reverse',
      error: 'bg-error hover:bg-error-hover text-content-reverse',
      info: 'bg-info hover:bg-info-hover text-content-reverse',
      warning: 'bg-warning hover:bg-warning-hover text-content-primary',
    } satisfies Record<
      | 'transparent'
      | 'background-soft'
      | 'foreground-soft'
      | Exclude<
          ColorName<
            'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface' | 'surfaceShades'
          >,
          'surface-2xs' | 'surface-xs' | 'surface-sm' | 'surface-md' | 'surface-lg' | 'surface-4xl'
        >,
      string
    >,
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
    variant: 'with-image',
    backgroundColor: 'background',
  },
});

interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  border?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, border = true, size, variant, backgroundColor, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        cardVariants({ size, backgroundColor, variant }),
        border === false ? '' : 'border-foreground border-t-2',
        className,
      )}
      {...props}
    />
  ),
);
Card.displayName = 'Card';

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ ...props }, ref) => <div ref={ref} {...props} />,
);
CardHeader.displayName = 'CardHeader';

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-wrap gap-4 pt-4 pr-6 pb-6 pl-6 font-body', className)}
      {...props}
    />
  ),
);
CardFooter.displayName = 'CardFooter';

const CardTag = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'card-tag mt-0 mb-0 flex gap-2 pt-4 pr-6 pl-6 font-body font-bold text-xs uppercase leading-h6 md:mb-0',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
CardTag.displayName = 'CardTag';

const CardTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'm-0 flex gap-2 pt-4 pr-6 pb-6 pl-6 font-body font-normal text-h4-xs md:text-h4-sm lg:text-h4',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'mt-0 pt-0 pr-6 pb-6 pl-6 font-body text-p-xs md:text-p-sm lg:text-p',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);
CardDescription.displayName = 'CardDescription';

const CardImage = React.forwardRef<
  HTMLImageElement,
  React.HTMLAttributes<HTMLImageElement> & {
    src: string;
    alt?: string;
    hoverColor?: boolean;
    classNames?: {
      image?: string;
    };
  }
>(({ className, alt = '', hoverColor = true, classNames, ...props }, ref) => (
  <div className={cn(`relative box-border w-full`, className)}>
    <img
      {...props}
      alt={alt}
      ref={ref}
      className={cn('h-64 w-full object-cover', classNames?.image)}
    />
    {hoverColor ? (
      <div className='pointer-events-none absolute top-0 left-0 z-1 h-full w-full bg-[linear-gradient(27.66deg,var(--card-hover-color),transparent_70.49%)] opacity-0 group-hover:opacity-75' />
    ) : null}
  </div>
));
CardImage.displayName = 'CardImage';

export { Card, CardDescription, CardFooter, CardHeader, CardImage, CardTag, CardTitle };
