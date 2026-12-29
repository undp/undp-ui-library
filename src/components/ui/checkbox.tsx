import { cva, type VariantProps } from 'class-variance-authority';
import { Check, Minus } from 'lucide-react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';
import React, { useId, useState } from 'react';
import type { ColorName } from '@/lib/colors';
import { cn } from '@/lib/utils';
import { Label } from './label';

const checkBoxVariants = cva(
  'peer h-4 w-4 shrink-0 rounded bg-background focus-visible:outline-hidden focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-disabled',
  {
    variants: {
      /**
       * Colour of the border and the tick, such as `primary`, `error` or `sdg-5`.
       * @default primary
       */
      color: {
        primary: 'border-primary group-hover:border-primary-light',
        secondary: 'border-secondary group-hover:border-secondary-light',
        tertiary: 'border-tertiary group-hover:border-tertiary-light',
        quaternary: 'border-quaternary group-hover:border-quaternary-light',
        foreground: 'border-foreground group-hover:border-foreground-soft',
        surface: 'border-stroke group-hover:border-stroke-hover',
        error: 'border-error group-hover:border-error-light',
        warning: 'border-warning group-hover:border-warning-light',
        info: 'border-info group-hover:border-info-light',
        success: 'border-success group-hover:border-success-light',

        'sdg-1': 'border-sdg-1 group-hover:border-sdg-1-light',
        'sdg-2': 'border-sdg-2 group-hover:border-sdg-2-light',
        'sdg-3': 'border-sdg-3 group-hover:border-sdg-3-light',
        'sdg-4': 'border-sdg-4 group-hover:border-sdg-4-light',
        'sdg-5': 'border-sdg-5 group-hover:border-sdg-5-light',
        'sdg-6': 'border-sdg-6 group-hover:border-sdg-6-light',
        'sdg-7': 'border-sdg-7 group-hover:border-sdg-7-light',
        'sdg-8': 'border-sdg-8 group-hover:border-sdg-8-light',
        'sdg-9': 'border-sdg-9 group-hover:border-sdg-9-light',
        'sdg-10': 'border-sdg-10 group-hover:border-sdg-10-light',
        'sdg-11': 'border-sdg-11 group-hover:border-sdg-11-light',
        'sdg-12': 'border-sdg-12 group-hover:border-sdg-12-light',
        'sdg-13': 'border-sdg-13 group-hover:border-sdg-13-light',
        'sdg-14': 'border-sdg-14 group-hover:border-sdg-14-light',
        'sdg-15': 'border-sdg-15 group-hover:border-sdg-15-light',
        'sdg-16': 'border-sdg-16 group-hover:border-sdg-16-light',
        'sdg-17': 'border-sdg-17 group-hover:border-sdg-17-light',

        male: 'border-categorical-male group-hover:border-categorical-male-light',
        female: 'border-categorical-female group-hover:border-categorical-female-light',
        urban: 'border-categorical-urban group-hover:border-categorical-urban-light',
        rural: 'border-categorical-rural group-hover:border-categorical-rural-light',
        child: 'border-categorical-child group-hover:border-categorical-child-light',
        adolescent: 'border-categorical-adolescent group-hover:border-categorical-adolescent-light',
        'young-adult':
          'border-categorical-young-adult group-hover:border-categorical-young-adult-light',
        adult: 'border-categorical-adult group-hover:border-categorical-adult-light',
        'older-adult':
          'border-categorical-older-adult group-hover:border-categorical-older-adult-light',

        red: 'border-accent-red group-hover:border-accent-red-light',
        orange: 'border-accent-orange group-hover:border-accent-orange-light',
        yellow: 'border-accent-yellow group-hover:border-accent-yellow-light',
        lime: 'border-accent-lime group-hover:border-accent-lime-light',
        green: 'border-accent-green group-hover:border-accent-green-light',
        teal: 'border-accent-teal group-hover:border-accent-teal-light',
        azure: 'border-accent-azure group-hover:border-accent-azure-light',
        blue: 'border-accent-blue group-hover:border-accent-blue-light',
        violet: 'border-accent-violet group-hover:border-accent-violet-light',
        pink: 'border-accent-pink group-hover:border-accent-pink-light',
      } satisfies Record<
        Exclude<
          ColorName<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
          'background'
        >,
        string
      >,
      /**
       * Thickness of the border and the tick.
       * @default normal
       */
      borderWeight: {
        light: 'border',
        normal: 'border-2',
      },
      /**
       * How round the corners of the box are.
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
    },
    defaultVariants: {
      color: 'primary',
      borderWeight: 'normal',
      rounded: 'base',
    },
  },
);

const checkVariants = cva('h-4 w-4', {
  variants: {
    color: {
      primary: 'stroke-primary',
      secondary: 'stroke-secondary',
      tertiary: 'stroke-tertiary',
      quaternary: 'stroke-quaternary',
      foreground: 'stroke-foreground',
      surface: 'stroke-surface',
      error: 'stroke-error',
      warning: 'stroke-warning',
      info: 'stroke-info',
      success: 'stroke-success',

      'sdg-1': 'stroke-sdg-1',
      'sdg-2': 'stroke-sdg-2',
      'sdg-3': 'stroke-sdg-3',
      'sdg-4': 'stroke-sdg-4',
      'sdg-5': 'stroke-sdg-5',
      'sdg-6': 'stroke-sdg-6',
      'sdg-7': 'stroke-sdg-7',
      'sdg-8': 'stroke-sdg-8',
      'sdg-9': 'stroke-sdg-9',
      'sdg-10': 'stroke-sdg-10',
      'sdg-11': 'stroke-sdg-11',
      'sdg-12': 'stroke-sdg-12',
      'sdg-13': 'stroke-sdg-13',
      'sdg-14': 'stroke-sdg-14',
      'sdg-15': 'stroke-sdg-15',
      'sdg-16': 'stroke-sdg-16',
      'sdg-17': 'stroke-sdg-17',

      male: 'stroke-categorical-male',
      female: 'stroke-categorical-female',
      urban: 'stroke-categorical-urban',
      rural: 'stroke-categorical-rural',
      child: 'stroke-categorical-child',
      adolescent: 'stroke-categorical-adolescent',
      'young-adult': 'stroke-categorical-young-adult',
      adult: 'stroke-categorical-adult',
      'older-adult': 'stroke-categorical-older-adult',

      red: 'stroke-accent-red',
      orange: 'stroke-accent-orange',
      yellow: 'stroke-accent-yellow',
      lime: 'stroke-accent-lime',
      green: 'stroke-accent-green',
      teal: 'stroke-accent-teal',
      azure: 'stroke-accent-azure',
      blue: 'stroke-accent-blue',
      violet: 'stroke-accent-violet',
      pink: 'stroke-accent-pink',
    } satisfies Record<
      Exclude<
        ColorName<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
        'background'
      >,
      string
    >,
    borderWeight: {
      light: '-mt-px',
      normal: '-mt-0.5',
    },
  },
  defaultVariants: {
    color: 'primary',
    borderWeight: 'normal',
  },
});
/**
 * Lets people turn one option on or off, or accept something, usually before they submit a form.
 *
 * For several options that belong together, use `CheckboxGroup`. For a setting that changes right away, use `Switch`. To choose only one option, use `RadioGroup` or `SegmentedControl`.
 *
 * Use `defaultChecked` if the checkbox can keep its own state. Use `checked` with `onCheckedChange` if you keep the state yourself. The value `indeterminate` shows a dash, for example when only some items of a list are selected.
 */
const Checkbox = React.forwardRef<
  React.ComponentRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> &
    VariantProps<typeof checkBoxVariants> & {
      /** Text next to the box. A click on it also changes the checkbox. Without it, set an `aria-label`. */
      label?: string;
      /** Classes for the parts: `label` for the text, `checkbox` for the box and `icon` for the tick or dash. `className` goes to the element around them. */
      classNames?: {
        label?: string;
        checkbox?: string;
        icon?: string;
      };
    }
>(({ className, classNames, label, color, rounded, borderWeight, ...props }, ref) => {
  const generatedId = useId();
  const id = props.id || generatedId;
  const [internalChecked, setInternalChecked] = useState(props.defaultChecked);
  const Icon = (props.checked ?? internalChecked) === 'indeterminate' ? Minus : Check;
  return (
    <div className={cn('group flex flex-row items-center gap-2', className)}>
      <CheckboxPrimitive.Root
        {...props}
        onCheckedChange={(checked) => {
          setInternalChecked(checked);
          props.onCheckedChange?.(checked);
        }}
        ref={ref}
        className={cn(checkBoxVariants({ color, borderWeight, rounded }), classNames?.checkbox)}
        id={id}
      >
        <CheckboxPrimitive.Indicator
          className={cn('flex items-center justify-center text-current')}
        >
          <Icon
            className={cn(checkVariants({ color, borderWeight }), classNames?.icon)}
            strokeWidth={borderWeight === 'light' ? 2 : 4}
          />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label ? (
        <Label className={cn('mt-0.5 text-base', classNames?.label)} htmlFor={id}>
          {label}
        </Label>
      ) : null}
    </div>
  );
});
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };

export type CheckboxVariantProps = VariantProps<typeof checkBoxVariants>;
