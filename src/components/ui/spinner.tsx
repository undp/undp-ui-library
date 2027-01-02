import { cva, type VariantProps } from 'class-variance-authority';
import type React from 'react';

import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';

const spinnerVariants = cva('animate-spin border-[5px] rounded-full inline-block box-border', {
  variants: {
    /**
     * Colour of the circle.
     * @default primary
     */
    color: {
      primary: 'border-primary !border-b-stroke',
      secondary: 'border-secondary !border-b-stroke',
      tertiary: 'border-tertiary !border-b-stroke',
      quaternary: 'border-stroke !border-b-quaternary',
      foreground: 'border-foreground !border-b-stroke',
      error: 'border-error !border-b-stroke',
      warning: 'border-warning !border-b-stroke',
      info: 'border-info !border-b-stroke',
      success: 'border-success !border-b-stroke',

      red: 'border-accent-red !border-b-stroke',
      orange: 'border-accent-orange !border-b-stroke',
      yellow: 'border-accent-yellow !border-b-stroke',
      lime: 'border-accent-lime !border-b-stroke',
      green: 'border-accent-green !border-b-stroke',
      teal: 'border-accent-teal !border-b-stroke',
      azure: 'border-accent-azure !border-b-stroke',
      blue: 'border-accent-blue !border-b-stroke',
      violet: 'border-accent-violet !border-b-stroke',
      pink: 'border-accent-pink !border-b-stroke',

      'sdg-1': 'border-sdg-1 !border-b-stroke',
      'sdg-2': 'border-sdg-2 !border-b-stroke',
      'sdg-3': 'border-sdg-3 !border-b-stroke',
      'sdg-4': 'border-sdg-4 !border-b-stroke',
      'sdg-5': 'border-sdg-5 !border-b-stroke',
      'sdg-6': 'border-sdg-6 !border-b-stroke',
      'sdg-7': 'border-sdg-7 !border-b-stroke',
      'sdg-8': 'border-sdg-8 !border-b-stroke',
      'sdg-9': 'border-sdg-9 !border-b-stroke',
      'sdg-10': 'border-sdg-10 !border-b-stroke',
      'sdg-11': 'border-sdg-11 !border-b-stroke',
      'sdg-12': 'border-sdg-12 !border-b-stroke',
      'sdg-13': 'border-sdg-13 !border-b-stroke',
      'sdg-14': 'border-sdg-14 !border-b-stroke',
      'sdg-15': 'border-sdg-15 !border-b-stroke',
      'sdg-16': 'border-sdg-16 !border-b-stroke',
      'sdg-17': 'border-sdg-17 !border-b-stroke',

      male: 'border-categorical-male !border-b-stroke',
      female: 'border-categorical-female !border-b-stroke',
      urban: 'border-categorical-urban !border-b-stroke',
      rural: 'border-categorical-rural !border-b-stroke',
      child: 'border-categorical-child !border-b-stroke',
      adolescent: 'border-categorical-adolescent !border-b-stroke',
      'young-adult': 'border-categorical-young-adult !border-b-stroke',
      adult: 'border-categorical-adult !border-b-stroke',
      'older-adult': 'border-categorical-older-adult !border-b-stroke',
    } satisfies Record<
      Exclude<
        ColorNameType<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
        'surface' | 'background'
      >,
      string
    >,
    /**
     * Size of the circle: 24, 32 or 48px.
     * @default base
     */
    size: {
      sm: 'border-[2px] h-6 w-6',
      base: 'border-[4px] h-8 w-8',
      lg: 'border-[6px] h-12 w-12',
    },
  },
  defaultVariants: {
    size: 'base',
    color: 'primary',
  },
});

interface SpinnerPropsType
  extends Omit<React.ComponentProps<'span'>, 'color'>,
    VariantProps<typeof spinnerVariants> {
  /** Hides the spinner if it is `false`. */
  show?: boolean;
}

/**
 * A turning circle that shows that something is loading.
 *
 * For a grey block in the place and size of the content, use `Skeleton`.
 *
 * Put a text in it, such as "Loading projects". Without it, screen readers have nothing to say. `className` goes to the circle.
 */
export function Spinner({
  size,
  color,
  show = true,
  children,
  className,
  ...props
}: SpinnerPropsType) {
  return (
    <span
      role='status'
      {...props}
      className={cn('flex-col items-center justify-center', show ? 'flex' : 'hidden')}
    >
      <span className={cn(spinnerVariants({ color, size }), className)} />
      {children}
    </span>
  );
}
