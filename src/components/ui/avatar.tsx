import { cva, type VariantProps } from 'class-variance-authority';
import { Avatar as AvatarPrimitive } from 'radix-ui';
import type * as React from 'react';
import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';

/**
 * Shows a person or a team as a small round picture, or with their initials.
 *
 * Put an `AvatarImage` and an `AvatarFallback` in it. If the name isn't next to it, put the name in the `alt` of the image.
 */
function Avatar({
  className,
  size = 'base',
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  /** Size of the picture. The badge and the text get a size that goes with it. */
  size?: 'base' | 'sm' | 'lg';
}) {
  return (
    <AvatarPrimitive.Root
      data-slot='avatar'
      data-size={size}
      className={cn(
        'group/avatar relative flex size-8 shrink-0 select-none rounded-full after:absolute after:inset-0 after:rounded-full data-[size=lg]:size-10 data-[size=sm]:size-6',
        className,
      )}
      {...props}
    />
  );
}

/** The picture. It only shows when it has loaded. */
function AvatarImage({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot='avatar-image'
      className={cn('aspect-square size-full rounded-full object-cover', className)}
      {...props}
    />
  );
}

const avatarColorVariants = cva(
  'flex size-full items-center justify-center rounded-full border-0 text-sm group-data-[size=sm]/avatar:text-xs',
  {
    variants: {
      /**
       * Background behind the initials. It also sets a text colour.
       * @default surface
       */
      color: {
        transparent: 'bg-transparent text-content-primary',
        background: 'bg-background text-content-primary',
        'background-soft': 'bg-background-soft text-content-primary',
        foreground: 'bg-foreground text-content-reverse',
        'foreground-soft': 'bg-foreground-soft text-content-reverse',

        primary: 'bg-primary text-content-reverse',
        secondary: 'bg-secondary text-content-reverse',
        tertiary: 'bg-tertiary text-content-reverse',
        quaternary: 'bg-quaternary text-content-primary',

        success: 'bg-success text-content-reverse',
        warning: 'bg-warning text-content-primary',
        info: 'bg-info text-content-reverse',
        error: 'bg-error text-content-reverse',

        surface: 'bg-surface text-content-primary',
        'surface-2xs': 'bg-surface-2xs text-content-primary',
        'surface-xs': 'bg-surface-xs text-content-primary',
        'surface-sm': 'bg-surface-sm text-content-primary',
        'surface-md': 'bg-surface-md text-content-primary',
        'surface-lg': 'bg-surface-lg text-content-primary',
        'surface-xl': 'bg-surface-xl text-content-reverse',
        'surface-2xl': 'bg-surface-2xl text-content-reverse',
        'surface-3xl': 'bg-surface-3xl text-content-reverse',
        'surface-4xl': 'bg-surface-4xl text-content-reverse',

        red: 'bg-accent-red text-content-reverse',
        orange: 'bg-accent-orange text-content-reverse',
        yellow: 'bg-accent-yellow text-content-reverse',
        lime: 'bg-accent-lime text-content-reverse',
        green: 'bg-accent-green text-content-reverse',
        teal: 'bg-accent-teal text-content-reverse',
        azure: 'bg-accent-azure text-content-reverse',
        blue: 'bg-accent-blue text-content-reverse',
        violet: 'bg-accent-violet text-content-reverse',
        pink: 'bg-accent-pink text-content-reverse',

        'sdg-1': 'bg-sdg-1 text-content-reverse',
        'sdg-2': 'bg-sdg-2 text-content-reverse',
        'sdg-3': 'bg-sdg-3 text-content-reverse',
        'sdg-4': 'bg-sdg-4 text-content-reverse',
        'sdg-5': 'bg-sdg-5 text-content-reverse',
        'sdg-6': 'bg-sdg-6 text-content-reverse',
        'sdg-7': 'bg-sdg-7 text-content-reverse',
        'sdg-8': 'bg-sdg-8 text-content-reverse',
        'sdg-9': 'bg-sdg-9 text-content-reverse',
        'sdg-10': 'bg-sdg-10 text-content-reverse',
        'sdg-11': 'bg-sdg-11 text-content-reverse',
        'sdg-12': 'bg-sdg-12 text-content-reverse',
        'sdg-13': 'bg-sdg-13 text-content-reverse',
        'sdg-14': 'bg-sdg-14 text-content-reverse',
        'sdg-15': 'bg-sdg-15 text-content-reverse',
        'sdg-16': 'bg-sdg-16 text-content-reverse',
        'sdg-17': 'bg-sdg-17 text-content-reverse',

        male: 'bg-categorical-male text-content-reverse',
        female: 'bg-categorical-female text-content-reverse',
        urban: 'bg-categorical-urban text-content-reverse',
        rural: 'bg-categorical-rural text-content-reverse',
        child: 'bg-categorical-child text-content-reverse',
        adolescent: 'bg-categorical-adolescent text-content-reverse',
        'young-adult': 'bg-categorical-young-adult text-content-reverse',
        adult: 'bg-categorical-adult text-content-reverse',
        'older-adult': 'bg-categorical-older-adult text-content-reverse',
      } satisfies Record<
        'transparent' | 'background-soft' | 'foreground-soft' | ColorNameType,
        string
      >,
      /**
       * The thin line around the initials.
       * @default true
       */
      hasBorder: {
        true: 'border border-stroke',
        false: '',
      },
    },
    defaultVariants: {
      color: 'surface',
      hasBorder: true,
    },
  },
);

/** What people see while the picture loads or if there is none, such as initials. Its `color` takes every colour name, such as `primary` or `sdg-5`. */
function AvatarFallback({
  className,
  color,
  hasBorder,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback> &
  VariantProps<typeof avatarColorVariants>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot='avatar-fallback'
      className={cn(avatarColorVariants({ color, hasBorder }), className)}
      {...props}
    />
  );
}

const avatarBadgeVariants = cva(
  'absolute right-0 bottom-0 z-10 inline-flex select-none items-center justify-center rounded-full text-content-reverse group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden group-data-[size=base]/avatar:size-2.5 group-data-[size=base]/avatar:[&>svg]:size-2 group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2',
  {
    variants: {
      /**
       * Colour of the dot: `available` is green, `idle` is yellow, `busy` is red and `offline` is empty.
       * @default available
       */
      status: {
        available: 'bg-success',
        idle: 'bg-warning-hover',
        offline: 'bg-background border-2 border-stroke-2xl',
        busy: 'bg-error',
      },
    },
    defaultVariants: {
      status: 'available',
    },
  },
);

/** A dot on the corner of the `Avatar` for the status of a person. Put a text for screen readers in it, such as `<span className="sr-only">Available</span>`. */
function AvatarBadge({
  className,
  status,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof avatarBadgeVariants>) {
  return (
    <span
      data-slot='avatar-badge'
      className={cn(avatarBadgeVariants({ status }), className)}
      {...props}
    />
  );
}

/** Puts some avatars partly over each other, such as the members of a team. */
function AvatarGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='avatar-group'
      className={cn('group/avatar-group flex -space-x-2', className)}
      {...props}
    />
  );
}

/** The number of people who don't fit in the group, such as "+3". Put it last in the `AvatarGroup`. */
function AvatarGroupCount({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='avatar-group-count'
      className={cn(
        'relative flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-content-secondary text-sm group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4 group-has-data-[size=lg]/avatar-group:[&>svg]:size-5 group-has-data-[size=sm]/avatar-group:[&>svg]:size-3',
        className,
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage };
