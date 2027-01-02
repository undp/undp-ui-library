import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import type * as React from 'react';
import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';
import { Arrow1, Arrow2, Download, ExternalLink } from '../icons/animated-icons';

const buttonVariants = cva(
  'cursor-pointer group/btn m-0! tracking-[0.48px] inline-flex items-center justify-center gap-2 uppercase whitespace-nowrap rounded font-bold transition-colors focus-visible:outline-hidden focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-(--btn) text-(--btn-ink) hover:bg-(--btn-hover)',
        outline: 'bg-transparent border-2 border-(--btn) text-(--btn) hover:bg-foreground/2',
        icon: 'bg-(--btn) text-(--btn-ink) hover:bg-(--btn-hover)',
        text: 'text-(--btn) bg-transparent hover:text-(--btn-hover)',
        link: 'bg-transparent text-content-primary [&_.button-end-icon]:text-(--btn)',
        'link-reverse': 'bg-transparent text-content-reverse [&_.button-end-icon]:text-(--btn)',
      },
      /**
       * Colour of the background. In `outline` and `text` it is the colour of the text, and in the link variants of the icon after the text. The `icon` variant uses `surface-md` by default.
       * @default primary
       */
      color: {
        primary:
          '[--btn:var(--color-primary)] [--btn-hover:var(--color-primary-hover)] [--btn-ink:var(--color-content-reverse)]',
        secondary:
          '[--btn:var(--color-secondary)] [--btn-hover:var(--color-secondary-hover)] [--btn-ink:var(--color-content-reverse)]',
        tertiary:
          '[--btn:var(--color-tertiary)] [--btn-hover:var(--color-tertiary-hover)] [--btn-ink:var(--color-content-reverse)]',
        quaternary:
          '[--btn:var(--color-quaternary)] [--btn-hover:var(--color-quaternary-hover)] [--btn-ink:var(--color-content-reverse)]',
        success:
          '[--btn:var(--color-success)] [--btn-hover:var(--color-success-hover)] [--btn-ink:var(--color-content-reverse)]',
        warning:
          '[--btn:var(--color-warning)] [--btn-hover:var(--color-warning-hover)] [--btn-ink:var(--color-content-primary)]',
        info: '[--btn:var(--color-info)] [--btn-hover:var(--color-info-hover)] [--btn-ink:var(--color-content-reverse)]',
        error:
          '[--btn:var(--color-error)] [--btn-hover:var(--color-error-hover)] [--btn-ink:var(--color-content-reverse)]',

        background:
          '[--btn:var(--color-background)] [--btn-hover:var(--color-background-soft)] [--btn-ink:var(--color-content-primary)]',
        surface:
          '[--btn:var(--color-surface)] [--btn-ink:var(--color-content-primary)] [--btn-hover:var(--color-surface-hover)]',
        'surface-2xs':
          '[--btn:var(--color-surface-2xs)] [--btn-ink:var(--color-content-primary)] [--btn-hover:var(--color-surface-xs)]',
        'surface-xs':
          '[--btn:var(--color-surface-xs)] [--btn-ink:var(--color-content-primary)] [--btn-hover:var(--color-surface-sm)]',
        'surface-sm':
          '[--btn:var(--color-surface-sm)] [--btn-ink:var(--color-content-primary)] [--btn-hover:var(--color-surface-md)]',
        'surface-md':
          '[--btn:var(--color-surface-md)] [--btn-ink:var(--color-content-primary)] [--btn-hover:var(--color-surface-lg)]',
        'surface-lg':
          '[--btn:var(--color-surface-lg)] [--btn-ink:var(--color-content-primary)] [--btn-hover:var(--color-surface-xl)]',
        'surface-xl':
          '[--btn:var(--color-surface-xl)] [--btn-ink:var(--color-content-reverse)] [--btn-hover:var(--color-surface-2xl)]',
        'surface-2xl':
          '[--btn:var(--color-surface-2xl)] [--btn-ink:var(--color-content-reverse)] [--btn-hover:var(--color-surface-3xl)]',
        'surface-3xl':
          '[--btn:var(--color-surface-3xl)] [--btn-ink:var(--color-content-reverse)] [--btn-hover:var(--color-surface-4xl)]',
        'surface-4xl':
          '[--btn:var(--color-surface-4xl)] [--btn-ink:var(--color-content-reverse)] [--btn-hover:var(--color-foreground)]',
        foreground:
          '[--btn:var(--color-foreground)] [--btn-hover:var(--color-foreground-soft)] [--btn-ink:var(--color-content-reverse)]',

        red: '[--btn:var(--color-accent-red)] [--btn-hover:var(--color-accent-red-hover)] [--btn-ink:var(--color-content-reverse)]',
        orange:
          '[--btn:var(--color-accent-orange)] [--btn-hover:var(--color-accent-orange-hover)] [--btn-ink:var(--color-content-reverse)]',
        yellow:
          '[--btn:var(--color-accent-yellow)] [--btn-hover:var(--color-accent-yellow-hover)] [--btn-ink:var(--color-content-reverse)]',
        lime: '[--btn:var(--color-accent-lime)] [--btn-hover:var(--color-accent-lime-hover)] [--btn-ink:var(--color-content-reverse)]',
        green:
          '[--btn:var(--color-accent-green)] [--btn-hover:var(--color-accent-green-hover)] [--btn-ink:var(--color-content-reverse)]',
        teal: '[--btn:var(--color-accent-teal)] [--btn-hover:var(--color-accent-teal-hover)] [--btn-ink:var(--color-content-reverse)]',
        azure:
          '[--btn:var(--color-accent-azure)] [--btn-hover:var(--color-accent-azure-hover)] [--btn-ink:var(--color-content-reverse)]',
        blue: '[--btn:var(--color-accent-blue)] [--btn-hover:var(--color-accent-blue-hover)] [--btn-ink:var(--color-content-reverse)]',
        violet:
          '[--btn:var(--color-accent-violet)] [--btn-hover:var(--color-accent-violet-hover)] [--btn-ink:var(--color-content-reverse)]',
        pink: '[--btn:var(--color-accent-pink)] [--btn-hover:var(--color-accent-pink-hover)] [--btn-ink:var(--color-content-reverse)]',

        'sdg-1':
          '[--btn:var(--color-sdg-1)] [--btn-hover:var(--color-sdg-1-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-2':
          '[--btn:var(--color-sdg-2)] [--btn-hover:var(--color-sdg-2-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-3':
          '[--btn:var(--color-sdg-3)] [--btn-hover:var(--color-sdg-3-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-4':
          '[--btn:var(--color-sdg-4)] [--btn-hover:var(--color-sdg-4-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-5':
          '[--btn:var(--color-sdg-5)] [--btn-hover:var(--color-sdg-5-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-6':
          '[--btn:var(--color-sdg-6)] [--btn-hover:var(--color-sdg-6-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-7':
          '[--btn:var(--color-sdg-7)] [--btn-hover:var(--color-sdg-7-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-8':
          '[--btn:var(--color-sdg-8)] [--btn-hover:var(--color-sdg-8-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-9':
          '[--btn:var(--color-sdg-9)] [--btn-hover:var(--color-sdg-9-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-10':
          '[--btn:var(--color-sdg-10)] [--btn-hover:var(--color-sdg-10-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-11':
          '[--btn:var(--color-sdg-11)] [--btn-hover:var(--color-sdg-11-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-12':
          '[--btn:var(--color-sdg-12)] [--btn-hover:var(--color-sdg-12-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-13':
          '[--btn:var(--color-sdg-13)] [--btn-hover:var(--color-sdg-13-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-14':
          '[--btn:var(--color-sdg-14)] [--btn-hover:var(--color-sdg-14-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-15':
          '[--btn:var(--color-sdg-15)] [--btn-hover:var(--color-sdg-15-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-16':
          '[--btn:var(--color-sdg-16)] [--btn-hover:var(--color-sdg-16-hover)] [--btn-ink:var(--color-content-reverse)]',
        'sdg-17':
          '[--btn:var(--color-sdg-17)] [--btn-hover:var(--color-sdg-17-hover)] [--btn-ink:var(--color-content-reverse)]',

        male: '[--btn:var(--color-categorical-male)] [--btn-hover:var(--color-categorical-male-hover)] [--btn-ink:var(--color-content-reverse)]',
        female:
          '[--btn:var(--color-categorical-female)] [--btn-hover:var(--color-categorical-female-hover)] [--btn-ink:var(--color-content-reverse)]',
        urban:
          '[--btn:var(--color-categorical-urban)] [--btn-hover:var(--color-categorical-urban-hover)] [--btn-ink:var(--color-content-reverse)]',
        rural:
          '[--btn:var(--color-categorical-rural)] [--btn-hover:var(--color-categorical-rural-hover)] [--btn-ink:var(--color-content-reverse)]',
        child:
          '[--btn:var(--color-categorical-child)] [--btn-hover:var(--color-categorical-child-hover)] [--btn-ink:var(--color-content-reverse)]',
        adolescent:
          '[--btn:var(--color-categorical-adolescent)] [--btn-hover:var(--color-categorical-adolescent-hover)] [--btn-ink:var(--color-content-reverse)]',
        'young-adult':
          '[--btn:var(--color-categorical-young-adult)] [--btn-hover:var(--color-categorical-young-adult-hover)] [--btn-ink:var(--color-content-reverse)]',
        adult:
          '[--btn:var(--color-categorical-adult)] [--btn-hover:var(--color-categorical-adult-hover)] [--btn-ink:var(--color-content-reverse)]',
        'older-adult':
          '[--btn:var(--color-categorical-older-adult)] [--btn-hover:var(--color-categorical-older-adult-hover)] [--btn-ink:var(--color-content-reverse)]',
      } satisfies Record<ColorNameType, string>,
      /**
       * Text size. The space around the text is set by `padding`.
       * @default base
       */
      size: {
        base: 'text-base leading-xs',
        xs: 'text-xs leading-xs',
        sm: 'text-sm leading-xs',
        xl: 'text-xl leading-xs',
      },
      /**
       * How round the corners are.
       * @default base
       */
      rounded: {
        base: 'rounded-base',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        full: 'rounded-full',
      },
      /**
       * Space around the content. Use `none` to line up a `text` or `link` button with the text around it.
       * @default base
       */
      padding: {
        base: 'py-4 px-6 data-[variant=icon]:py-6',
        sm: 'px-4 py-2 data-[variant=icon]:py-4',
        none: 'py-0 px-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      color: 'primary',
      size: 'base',
      padding: 'base',
      rounded: 'base',
    },
  },
);

type ButtonVariantsType = VariantProps<typeof buttonVariants>;

type EndIconType = 'arrow' | 'arrow-2' | 'download' | 'external-link' | 'none';

type ButtonIconPropsType =
  | {
      /**
       * How much the button stands out. Use `primary` for the main action, `outline` for a less important one and `text` for the least important one. `link` and `link-reverse` are for links, on a light and on a dark background. `icon` is for a button with only an icon.
       */
      variant: 'icon';
      /**
       * Icon after the text. It tells people what happens when they click.
       *
       * - `arrow`: goes to another page or to the next step. `primary`, `link` and `link-reverse` show it by default.
       * - `arrow-2`: the same, but the arrow gets a long line on hover. Use it for a link that needs more attention and has empty space after it. Only for `link` and `link-reverse`.
       * - `download`: downloads a file.
       * - `external-link`: opens another website.
       * - `none`: does something on this page, such as saving, closing or deleting.
       *
       * The `icon` variant never shows an end icon.
       */
      endIcon?: 'none';
    }
  | { variant: 'link' | 'link-reverse'; endIcon?: EndIconType }
  | { variant?: 'primary' | 'outline' | 'text' | null; endIcon?: Exclude<EndIconType, 'arrow-2'> };

export type ButtonPropsType = React.ComponentProps<'button'> &
  Omit<ButtonVariantsType, 'variant'> &
  ButtonIconPropsType & {
    /** Gives the look of the button to the one element inside it, instead of adding a `<button>`. Use it with a link that goes to a page or a file. In a card that is already a link, use it with a `span`. Don't use it for an action, such as saving or opening a modal. */
    asChild?: boolean;
  };

const hasDefaultArrow = (variant: ButtonVariantsType['variant']) =>
  variant === 'primary' || variant === 'link' || variant === 'link-reverse';

/**
 * Starts an action, such as saving a form or opening a modal.
 *
 * To go to another page, use `asChild` with a link inside, so that it stays a real link. To choose one of a few options, use `SegmentedControl`.
 *
 * It doesn't submit a form unless you set `type='submit'`. A button with only an icon needs an `aria-label`.
 */
function Button({
  className,
  variant = 'primary',
  color,
  size,
  endIcon,
  rounded,
  padding,
  asChild = false,
  type,
  children,
  ...props
}: ButtonPropsType) {
  const Comp = asChild ? Slot.Root : 'button';
  const icon =
    variant === 'icon' ? 'none' : (endIcon ?? (hasDefaultArrow(variant) ? 'arrow' : 'none'));
  return (
    <Comp
      type={type ?? (asChild ? undefined : 'button')}
      data-slot='button'
      data-variant={variant}
      data-size={size}
      className={cn(
        buttonVariants({
          variant,
          size,
          rounded,
          padding,
          color: color ?? (variant === 'icon' ? 'surface-md' : 'primary'),
        }),
        className,
      )}
      {...props}
    >
      <Slot.Slottable>{children}</Slot.Slottable>
      {icon === 'arrow' && (
        <div
          aria-hidden='true'
          className='button-end-icon ml-1 h-6 w-3.25 rtl:mr-1 rtl:ml-0 rtl:scale-x-[-1]'
        >
          <Arrow1 />
        </div>
      )}
      {icon === 'arrow-2' && (
        <div
          aria-hidden='true'
          className='button-end-icon ml-1 h-6 rtl:mr-1 rtl:ml-0 rtl:scale-x-[-1]'
        >
          <Arrow2 />
        </div>
      )}
      {icon === 'download' && (
        <div aria-hidden='true' className='button-end-icon ml-1 h-6 w-6 rtl:mr-1 rtl:ml-0'>
          <Download className='-mt-3' />
        </div>
      )}
      {icon === 'external-link' && (
        <div
          aria-hidden='true'
          className='button-end-icon ml-1 h-6 w-6 rtl:mr-1 rtl:ml-0 rtl:scale-x-[-1]'
        >
          <ExternalLink className='-mt-4.5' />
        </div>
      )}
    </Comp>
  );
}

export type ButtonColorType = NonNullable<VariantProps<typeof buttonVariants>['color']>;

export { Button, buttonVariants };
