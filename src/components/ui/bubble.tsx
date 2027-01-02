import { cva, type VariantProps } from 'class-variance-authority';
import { Slot as SlotPrimitive } from 'radix-ui';
import type * as React from 'react';
import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';

/** Puts bubbles under each other, such as more messages of the same person. */
function BubbleGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='bubble-group'
      className={cn('flex min-w-0 flex-col gap-2', className)}
      {...props}
    />
  );
}
const bubbleVariants = cva(
  'group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full',
  {
    variants: {
      /**
       * `primary` has a filled background. `outline` only has a border and text in the colour.
       * @default primary
       */
      variant: {
        primary:
          '*:data-[slot=bubble-content]:bg-(--bubble) *:data-[slot=bubble-content]:text-(--bubble-ink) [&>[data-slot=bubble-content]:is(button,a):hover]:bg-(--bubble-hover)',
        outline:
          '*:data-[slot=bubble-content]:bg-transparent *:data-[slot=bubble-content]:border *:data-[slot=bubble-content]:border-(--bubble) *:data-[slot=bubble-content]:text-(--bubble)',
      },
      /**
       * Colour of the background, or of the border and the text with `outline`.
       * @default primary
       */
      color: {
        primary:
          '[--bubble:var(--color-primary)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-primary-hover)]',
        secondary:
          '[--bubble:var(--color-secondary)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-secondary-hover)]',
        tertiary:
          '[--bubble:var(--color-tertiary)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-tertiary-hover)]',
        quaternary:
          '[--bubble:var(--color-quaternary)] [--bubble-ink:var(--color-content-primary)] [--bubble-hover:var(--color-quaternary-hover)]',

        success:
          '[--bubble:var(--color-success)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-success-hover)]',
        warning:
          '[--bubble:var(--color-warning)] [--bubble-ink:var(--color-content-primary)] [--bubble-hover:var(--color-warning-hover)]',
        info: '[--bubble:var(--color-info)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-info-hover)]',
        error:
          '[--bubble:var(--color-error)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-error-hover)]',

        surface:
          '[--bubble:var(--color-surface)] [--bubble-ink:var(--color-content-primary)] [--bubble-hover:var(--color-surface-hover)]',
        'surface-2xs':
          '[--bubble:var(--color-surface-2xs)] [--bubble-ink:var(--color-content-primary)] [--bubble-hover:var(--color-surface-xs)]',
        'surface-xs':
          '[--bubble:var(--color-surface-xs)] [--bubble-ink:var(--color-content-primary)] [--bubble-hover:var(--color-surface-sm)]',
        'surface-sm':
          '[--bubble:var(--color-surface-sm)] [--bubble-ink:var(--color-content-primary)] [--bubble-hover:var(--color-surface-md)]',
        'surface-md':
          '[--bubble:var(--color-surface-md)] [--bubble-ink:var(--color-content-primary)] [--bubble-hover:var(--color-surface-lg)]',
        'surface-lg':
          '[--bubble:var(--color-surface-lg)] [--bubble-ink:var(--color-content-primary)] [--bubble-hover:var(--color-surface-xl)]',
        'surface-xl':
          '[--bubble:var(--color-surface-xl)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-surface-2xl)]',
        'surface-2xl':
          '[--bubble:var(--color-surface-2xl)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-surface-3xl)]',
        'surface-3xl':
          '[--bubble:var(--color-surface-3xl)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-surface-4xl)]',
        'surface-4xl':
          '[--bubble:var(--color-surface-4xl)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-surface-4xl)]',

        foreground:
          '[--bubble:var(--color-foreground)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-foreground-soft)]',

        red: '[--bubble:var(--color-accent-red)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-accent-red-hover)]',
        orange:
          '[--bubble:var(--color-accent-orange)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-accent-orange-hover)]',
        yellow:
          '[--bubble:var(--color-accent-yellow)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-accent-yellow-hover)]',
        lime: '[--bubble:var(--color-accent-lime)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-accent-lime-hover)]',
        green:
          '[--bubble:var(--color-accent-green)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-accent-green-hover)]',
        teal: '[--bubble:var(--color-accent-teal)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-accent-teal-hover)]',
        azure:
          '[--bubble:var(--color-accent-azure)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-accent-azure-hover)]',
        blue: '[--bubble:var(--color-accent-blue)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-accent-blue-hover)]',
        violet:
          '[--bubble:var(--color-accent-violet)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-accent-violet-hover)]',
        pink: '[--bubble:var(--color-accent-pink)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-accent-pink-hover)]',

        'sdg-1':
          '[--bubble:var(--color-sdg-1)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-1-hover)]',
        'sdg-2':
          '[--bubble:var(--color-sdg-2)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-2-hover)]',
        'sdg-3':
          '[--bubble:var(--color-sdg-3)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-3-hover)]',
        'sdg-4':
          '[--bubble:var(--color-sdg-4)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-4-hover)]',
        'sdg-5':
          '[--bubble:var(--color-sdg-5)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-5-hover)]',
        'sdg-6':
          '[--bubble:var(--color-sdg-6)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-6-hover)]',
        'sdg-7':
          '[--bubble:var(--color-sdg-7)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-7-hover)]',
        'sdg-8':
          '[--bubble:var(--color-sdg-8)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-8-hover)]',
        'sdg-9':
          '[--bubble:var(--color-sdg-9)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-9-hover)]',
        'sdg-10':
          '[--bubble:var(--color-sdg-10)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-10-hover)]',
        'sdg-11':
          '[--bubble:var(--color-sdg-11)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-11-hover)]',
        'sdg-12':
          '[--bubble:var(--color-sdg-12)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-12-hover)]',
        'sdg-13':
          '[--bubble:var(--color-sdg-13)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-13-hover)]',
        'sdg-14':
          '[--bubble:var(--color-sdg-14)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-14-hover)]',
        'sdg-15':
          '[--bubble:var(--color-sdg-15)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-15-hover)]',
        'sdg-16':
          '[--bubble:var(--color-sdg-16)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-16-hover)]',
        'sdg-17':
          '[--bubble:var(--color-sdg-17)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-sdg-17-hover)]',

        male: '[--bubble:var(--color-categorical-male)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-categorical-male-hover)]',
        female:
          '[--bubble:var(--color-categorical-female)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-categorical-female-hover)]',
        urban:
          '[--bubble:var(--color-categorical-urban)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-categorical-urban-hover)]',
        rural:
          '[--bubble:var(--color-categorical-rural)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-categorical-rural-hover)]',
        child:
          '[--bubble:var(--color-categorical-child)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-categorical-child-hover)]',
        adolescent:
          '[--bubble:var(--color-categorical-adolescent)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-categorical-adolescent-hover)]',
        'young-adult':
          '[--bubble:var(--color-categorical-young-adult)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-categorical-young-adult-hover)]',
        adult:
          '[--bubble:var(--color-categorical-adult)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-categorical-adult-hover)]',
        'older-adult':
          '[--bubble:var(--color-categorical-older-adult)] [--bubble-ink:var(--color-content-reverse)] [--bubble-hover:var(--color-categorical-older-adult-hover)]',
      } satisfies Record<Exclude<ColorNameType, 'background'>, string>,
      /**
       * How round the corners are.
       * @default 3xl
       */
      rounded: {
        base: '*:data-[slot=bubble-content]:rounded-base',
        sm: '*:data-[slot=bubble-content]:rounded-sm',
        md: '*:data-[slot=bubble-content]:rounded-md',
        lg: '*:data-[slot=bubble-content]:rounded-lg',
        xl: '*:data-[slot=bubble-content]:rounded-xl',
        '2xl': '*:data-[slot=bubble-content]:rounded-2xl',
        '3xl': '*:data-[slot=bubble-content]:rounded-3xl',
        full: '*:data-[slot=bubble-content]:rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      color: 'primary',
      rounded: '3xl',
    },
  },
);
/**
 * The coloured box around the text of a chat message.
 *
 * For a picture, a name or a time next to it, put it in a `Message`. For a note between messages, such as a date, use `Marker`.
 *
 * Put a `BubbleContent` in it. The colour goes to that part.
 */
function Bubble({
  variant,
  align = 'start',
  className,
  color,
  rounded,
  ...props
}: React.ComponentProps<'div'> &
  VariantProps<typeof bubbleVariants> & {
    /** Side of the bubble: `start` for other people, and `end` for the user. In a `Message` with `align='end'`, the bubble follows it. */
    align?: 'start' | 'end';
  }) {
  return (
    <div
      data-slot='bubble'
      data-variant={variant}
      data-align={align}
      className={cn(bubbleVariants({ variant, color, rounded }), className)}
      {...props}
    />
  );
}
/** The text of the message. */
function BubbleContent({
  asChild = false,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  /**
   * Uses the one element inside it instead of a `div`. Use it with a button for an answer that people can choose, or with a link if the whole message is one link. Don't use it for a message with a link in its text.
   * @default false
   */
  asChild?: boolean;
}) {
  const Comp = asChild ? SlotPrimitive.Slot : 'div';
  return (
    <Comp
      data-slot='bubble-content'
      className={cn(
        'wrap-break-word w-fit min-w-0 max-w-full overflow-hidden border border-transparent px-3 py-2.5 text-sm leading-lg group-data-[align=end]/bubble:self-end [button,a]:outline-none [button,a]:transition-colors [button,a]:focus-visible:border-ring [button,a]:focus-visible:ring-3 [button,a]:focus-visible:ring-ring/30 [button]:text-left',
        className,
      )}
      {...props}
    />
  );
}
const bubbleReactionsVariants = cva(
  'absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full bg-surface border border-stroke px-1.5 py-0.5 text-sm has-[button]:p-0',
  {
    variants: {
      side: {
        top: 'top-0 -translate-y-3/4',
        bottom: 'bottom-0 translate-y-3/4',
      },
      align: {
        start: 'left-3',
        end: 'right-3',
      },
    },
    defaultVariants: {
      side: 'bottom',
      align: 'end',
    },
  },
);
/** Emoji or small buttons on the edge of the bubble. Leave space next to the bubble, because they stick out. */
function BubbleReactions({
  side = 'bottom',
  align = 'end',
  className,
  ...props
}: React.ComponentProps<'div'> & {
  /** Side of the bubble where the reactions are. */
  align?: 'start' | 'end';
  /** Edge of the bubble where the reactions are. */
  side?: 'top' | 'bottom';
}) {
  return (
    <div
      data-slot='bubble-reactions'
      data-align={align}
      data-side={side}
      className={cn(bubbleReactionsVariants({ side, align }), className)}
      {...props}
    />
  );
}

export { Bubble, BubbleContent, BubbleGroup, BubbleReactions };
