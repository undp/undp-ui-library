import { cva, type VariantProps } from 'class-variance-authority';
import { Circle } from 'lucide-react';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';
import React, { useId } from 'react';
import type { ColorName } from '@/lib/colors';
import { cn } from '@/lib/utils';
import { Label } from './label';

const radioVariants = cva(
  'peer aspect-square h-4 w-4 bg-background rounded-full text-content-primary focus:outline-hidden focus-visible:ring-1 disabled:cursor-not-allowed disabled:opacity-disabled',
  {
    variants: {
      /**
       * Colour of the border and the dot, such as `primary`, `error` or `sdg-5`.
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
      } satisfies Record<
        Exclude<
          ColorName<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
          'background'
        >,
        string
      >,
      /**
       * Thickness of the border and size of the dot.
       * @default normal
       */
      borderWeight: {
        light: 'border',
        normal: 'border-2',
      },
    },
    defaultVariants: {
      color: 'primary',
      borderWeight: 'normal',
    },
  },
);

const radioCheckVariants = cva('stroke-0', {
  variants: {
    color: {
      primary: 'fill-primary',
      secondary: 'fill-secondary',
      tertiary: 'fill-tertiary',
      quaternary: 'fill-quaternary',
      foreground: 'fill-foreground',
      surface: 'fill-surface',
      error: 'fill-error',
      warning: 'fill-warning',
      info: 'fill-info',
      success: 'fill-success',

      red: 'fill-accent-red',
      orange: 'fill-accent-orange',
      yellow: 'fill-accent-yellow',
      lime: 'fill-accent-lime',
      green: 'fill-accent-green',
      teal: 'fill-accent-teal',
      azure: 'fill-accent-azure',
      blue: 'fill-accent-blue',
      violet: 'fill-accent-violet',
      pink: 'fill-accent-pink',

      'sdg-1': 'fill-sdg-1',
      'sdg-2': 'fill-sdg-2',
      'sdg-3': 'fill-sdg-3',
      'sdg-4': 'fill-sdg-4',
      'sdg-5': 'fill-sdg-5',
      'sdg-6': 'fill-sdg-6',
      'sdg-7': 'fill-sdg-7',
      'sdg-8': 'fill-sdg-8',
      'sdg-9': 'fill-sdg-9',
      'sdg-10': 'fill-sdg-10',
      'sdg-11': 'fill-sdg-11',
      'sdg-12': 'fill-sdg-12',
      'sdg-13': 'fill-sdg-13',
      'sdg-14': 'fill-sdg-14',
      'sdg-15': 'fill-sdg-15',
      'sdg-16': 'fill-sdg-16',
      'sdg-17': 'fill-sdg-17',

      male: 'fill-categorical-male',
      female: 'fill-categorical-female',
      urban: 'fill-categorical-urban',
      rural: 'fill-categorical-rural',
      child: 'fill-categorical-child',
      adolescent: 'fill-categorical-adolescent',
      'young-adult': 'fill-categorical-young-adult',
      adult: 'fill-categorical-adult',
      'older-adult': 'fill-categorical-older-adult',
    } satisfies Record<
      Exclude<
        ColorName<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
        'background'
      >,
      string
    >,
    borderWeight: {
      light: 'h-1.5 w-1.5',
      normal: 'h-2.5 w-2.5',
    },
  },
  defaultVariants: {
    color: 'primary',
    borderWeight: 'normal',
  },
});

const RadioGroupContext = React.createContext<VariantProps<typeof radioVariants>>({
  color: undefined,
  borderWeight: undefined,
});

/**
 * Lets people choose one option from a short list, where they can read all options at once.
 *
 * For a few short options that change a view, use `SegmentedControl`. For a long list, use `DropdownSelect`. To choose more than one option, use `CheckboxGroup`.
 *
 * Put a `RadioGroupItem` in it for each option, and give the group an `aria-label` or `aria-labelledby`. Use `defaultValue` if the group can keep its own state, and `value` with `onValueChange` if you keep the state yourself. The options are in a row: add the class `flex-col` to put them below each other.
 */
const RadioGroup = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root> &
    VariantProps<typeof radioVariants>
>(({ className, color, borderWeight, ...props }, ref) => {
  const contextValue = React.useMemo(
    () => ({
      color,
      borderWeight,
    }),
    [color, borderWeight],
  );
  return (
    <RadioGroupContext.Provider value={contextValue}>
      <RadioGroupPrimitive.Root
        {...props}
        className={cn('flex flex-row flex-wrap gap-x-4 gap-y-2 rtl:[direction:rtl]', className)}
        ref={ref}
      />
    </RadioGroupContext.Provider>
  );
});
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

/** One option in a `RadioGroup`. The group sets its colour and border. */
const RadioGroupItem = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> & {
    /** Text next to the radio button. A click on it also selects the option. */
    label: string;
    /** Classes for the parts: `radio` for the round button and `label` for the text. `className` goes to the element around them. */
    classNames?: {
      radio?: string;
      label?: string;
    };
  }
>(({ className, classNames, label, ...props }, ref) => {
  const generatedId = useId();
  const id = props.id || generatedId;
  const { color, borderWeight } = React.useContext(RadioGroupContext);
  return (
    <div className={cn('group flex flex-row items-center gap-2', className)}>
      <RadioGroupPrimitive.Item
        {...props}
        ref={ref}
        className={cn(radioVariants({ color, borderWeight }), classNames?.radio)}
        id={id}
      >
        <RadioGroupPrimitive.Indicator className='flex items-center justify-center'>
          <Circle className={radioCheckVariants({ color, borderWeight })} />
        </RadioGroupPrimitive.Indicator>
      </RadioGroupPrimitive.Item>
      <Label className={cn('mt-0.5 text-base!', classNames?.label)} htmlFor={id}>
        {label}
      </Label>
    </div>
  );
});
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export { RadioGroup, RadioGroupItem };
