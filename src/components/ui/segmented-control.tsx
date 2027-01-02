import { cva, type VariantProps } from 'class-variance-authority';
import { useEffect, useEffectEvent, useState } from 'react';

import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';

const segmentedButtonVariants = cva('inline-flex rounded-base bg-surface', {
  variants: {
    variant: {
      normal: 'border-2 border-foreground bg-background',
      light: 'border-0',
    },
    size: {
      sm: '',
      base: '',
    },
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
  compoundVariants: [
    { variant: 'normal', size: 'sm', class: 'p-0' },
    { variant: 'normal', size: 'base', class: 'p-0' },
    { variant: 'light', size: 'sm', class: 'p-[3px]' },
    { variant: 'light', size: 'base', class: 'p-[5px]' },
  ],
  defaultVariants: {
    size: 'base',
    variant: 'normal',
    rounded: 'base',
  },
});

const buttonSelectedVariants = cva('disabled:opacity-disabled disabled:cursor-not-allowed', {
  variants: {
    /**
     * Look of the control: `normal` has a dark border and fills the selected option with colour. `light` has a grey background and colours the text of the selected option.
     * @default normal
     */
    variant: {
      normal: '',
      light: '',
    },
    /**
     * Colour of the selected option.
     * @default primary
     */
    color: {
      primary: '',
      secondary: '',
      tertiary: '',
      quaternary: '',
      foreground: '',
      error: '',
      warning: '',
      info: '',
      success: '',

      red: '',
      orange: '',
      yellow: '',
      lime: '',
      green: '',
      teal: '',
      azure: '',
      blue: '',
      violet: '',
      pink: '',

      'sdg-1': '',
      'sdg-2': '',
      'sdg-3': '',
      'sdg-4': '',
      'sdg-5': '',
      'sdg-6': '',
      'sdg-7': '',
      'sdg-8': '',
      'sdg-9': '',
      'sdg-10': '',
      'sdg-11': '',
      'sdg-12': '',
      'sdg-13': '',
      'sdg-14': '',
      'sdg-15': '',
      'sdg-16': '',
      'sdg-17': '',

      male: '',
      female: '',
      urban: '',
      rural: '',
      child: '',
      adolescent: '',
      'young-adult': '',
      adult: '',
      'older-adult': '',
    } satisfies Record<
      Exclude<
        ColorNameType<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
        'surface' | 'background'
      >,
      string
    >,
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
  },

  compoundVariants: [
    { variant: 'normal', color: 'primary', class: 'bg-primary text-content-reverse' },
    { variant: 'normal', color: 'secondary', class: 'bg-secondary text-content-reverse' },
    { variant: 'normal', color: 'tertiary', class: 'bg-tertiary text-content-reverse' },
    { variant: 'normal', color: 'quaternary', class: 'bg-quaternary text-content-primary' },
    {
      variant: 'normal',
      color: 'foreground',
      class: 'font-bold bg-foreground text-content-reverse',
    },
    { variant: 'normal', color: 'error', class: 'bg-error text-content-reverse' },
    { variant: 'normal', color: 'warning', class: 'bg-warning text-content-primary' },
    { variant: 'normal', color: 'info', class: 'bg-info text-content-reverse' },
    { variant: 'normal', color: 'success', class: 'bg-success text-content-reverse' },

    { variant: 'normal', color: 'red', class: 'bg-accent-red text-content-reverse' },
    { variant: 'normal', color: 'orange', class: 'bg-accent-orange text-content-reverse' },
    { variant: 'normal', color: 'yellow', class: 'bg-accent-yellow text-content-reverse' },
    { variant: 'normal', color: 'lime', class: 'bg-accent-lime text-content-reverse' },
    { variant: 'normal', color: 'green', class: 'bg-accent-green text-content-reverse' },
    { variant: 'normal', color: 'teal', class: 'bg-accent-teal text-content-reverse' },
    { variant: 'normal', color: 'azure', class: 'bg-accent-azure text-content-reverse' },
    { variant: 'normal', color: 'blue', class: 'bg-accent-blue text-content-reverse' },
    { variant: 'normal', color: 'violet', class: 'bg-accent-violet text-content-reverse' },
    { variant: 'normal', color: 'pink', class: 'bg-accent-pink text-content-reverse' },

    { variant: 'normal', color: 'sdg-1', class: 'bg-sdg-1 text-content-reverse' },
    { variant: 'normal', color: 'sdg-2', class: 'bg-sdg-2 text-content-reverse' },
    { variant: 'normal', color: 'sdg-3', class: 'bg-sdg-3 text-content-reverse' },
    { variant: 'normal', color: 'sdg-4', class: 'bg-sdg-4 text-content-reverse' },
    { variant: 'normal', color: 'sdg-5', class: 'bg-sdg-5 text-content-reverse' },
    { variant: 'normal', color: 'sdg-6', class: 'bg-sdg-6 text-content-reverse' },
    { variant: 'normal', color: 'sdg-7', class: 'bg-sdg-7 text-content-reverse' },
    { variant: 'normal', color: 'sdg-8', class: 'bg-sdg-8 text-content-reverse' },
    { variant: 'normal', color: 'sdg-9', class: 'bg-sdg-9 text-content-reverse' },
    { variant: 'normal', color: 'sdg-10', class: 'bg-sdg-10 text-content-reverse' },
    { variant: 'normal', color: 'sdg-11', class: 'bg-sdg-11 text-content-reverse' },
    { variant: 'normal', color: 'sdg-12', class: 'bg-sdg-12 text-content-reverse' },
    { variant: 'normal', color: 'sdg-13', class: 'bg-sdg-13 text-content-reverse' },
    { variant: 'normal', color: 'sdg-14', class: 'bg-sdg-14 text-content-reverse' },
    { variant: 'normal', color: 'sdg-15', class: 'bg-sdg-15 text-content-reverse' },
    { variant: 'normal', color: 'sdg-16', class: 'bg-sdg-16 text-content-reverse' },
    { variant: 'normal', color: 'sdg-17', class: 'bg-sdg-17 text-content-reverse' },

    { variant: 'normal', color: 'male', class: 'bg-categorical-male text-content-reverse' },
    { variant: 'normal', color: 'female', class: 'bg-categorical-female text-content-reverse' },
    { variant: 'normal', color: 'urban', class: 'bg-categorical-urban text-content-reverse' },
    { variant: 'normal', color: 'rural', class: 'bg-categorical-rural text-content-reverse' },
    { variant: 'normal', color: 'child', class: 'bg-categorical-child text-content-reverse' },
    {
      variant: 'normal',
      color: 'adolescent',
      class: 'bg-categorical-adolescent text-content-reverse',
    },
    {
      variant: 'normal',
      color: 'young-adult',
      class: 'bg-categorical-young-adult text-content-reverse',
    },
    { variant: 'normal', color: 'adult', class: 'bg-categorical-adult text-content-reverse' },
    {
      variant: 'normal',
      color: 'older-adult',
      class: 'bg-categorical-older-adult text-content-reverse',
    },

    { variant: 'light', color: 'primary', class: 'font-bold bg-background text-primary' },
    { variant: 'light', color: 'secondary', class: 'font-bold bg-background text-secondary' },
    { variant: 'light', color: 'tertiary', class: 'font-bold bg-background text-tertiary' },
    { variant: 'light', color: 'quaternary', class: 'font-bold bg-background text-quaternary' },
    {
      variant: 'light',
      color: 'foreground',
      class: 'font-bold bg-background text-foreground',
    },
    { variant: 'light', color: 'error', class: 'font-bold bg-background text-error' },
    { variant: 'light', color: 'warning', class: 'font-bold bg-background text-warning' },
    { variant: 'light', color: 'info', class: 'font-bold bg-background text-info' },
    { variant: 'light', color: 'success', class: 'font-bold bg-background text-success' },

    { variant: 'light', color: 'red', class: 'font-bold bg-background text-accent-red' },
    { variant: 'light', color: 'orange', class: 'font-bold bg-background text-accent-orange' },
    { variant: 'light', color: 'yellow', class: 'font-bold bg-background text-accent-yellow' },
    { variant: 'light', color: 'lime', class: 'font-bold bg-background text-accent-lime' },
    { variant: 'light', color: 'green', class: 'font-bold bg-background text-accent-green' },
    { variant: 'light', color: 'teal', class: 'font-bold bg-background text-accent-teal' },
    { variant: 'light', color: 'azure', class: 'font-bold bg-background text-accent-azure' },
    { variant: 'light', color: 'blue', class: 'font-bold bg-background text-accent-blue' },
    { variant: 'light', color: 'violet', class: 'font-bold bg-background text-accent-violet' },
    { variant: 'light', color: 'pink', class: 'font-bold bg-background text-accent-pink' },

    { variant: 'light', color: 'sdg-1', class: 'font-bold bg-background text-sdg-1' },
    { variant: 'light', color: 'sdg-2', class: 'font-bold bg-background text-sdg-2' },
    { variant: 'light', color: 'sdg-3', class: 'font-bold bg-background text-sdg-3' },
    { variant: 'light', color: 'sdg-4', class: 'font-bold bg-background text-sdg-4' },
    { variant: 'light', color: 'sdg-5', class: 'font-bold bg-background text-sdg-5' },
    { variant: 'light', color: 'sdg-6', class: 'font-bold bg-background text-sdg-6' },
    { variant: 'light', color: 'sdg-7', class: 'font-bold bg-background text-sdg-7' },
    { variant: 'light', color: 'sdg-8', class: 'font-bold bg-background text-sdg-8' },
    { variant: 'light', color: 'sdg-9', class: 'font-bold bg-background text-sdg-9' },
    { variant: 'light', color: 'sdg-10', class: 'font-bold bg-background text-sdg-10' },
    { variant: 'light', color: 'sdg-11', class: 'font-bold bg-background text-sdg-11' },
    { variant: 'light', color: 'sdg-12', class: 'font-bold bg-background text-sdg-12' },
    { variant: 'light', color: 'sdg-13', class: 'font-bold bg-background text-sdg-13' },
    { variant: 'light', color: 'sdg-14', class: 'font-bold bg-background text-sdg-14' },
    { variant: 'light', color: 'sdg-15', class: 'font-bold bg-background text-sdg-15' },
    { variant: 'light', color: 'sdg-16', class: 'font-bold bg-background text-sdg-16' },
    { variant: 'light', color: 'sdg-17', class: 'font-bold bg-background text-sdg-17' },

    { variant: 'light', color: 'male', class: 'font-bold bg-background text-categorical-male' },
    { variant: 'light', color: 'female', class: 'font-bold bg-background text-categorical-female' },
    { variant: 'light', color: 'urban', class: 'font-bold bg-background text-categorical-urban' },
    { variant: 'light', color: 'rural', class: 'font-bold bg-background text-categorical-rural' },
    { variant: 'light', color: 'child', class: 'font-bold bg-background text-categorical-child' },
    {
      variant: 'light',
      color: 'adolescent',
      class: 'font-bold bg-background text-categorical-adolescent',
    },
    {
      variant: 'light',
      color: 'young-adult',
      class: 'font-bold bg-background text-categorical-young-adult',
    },
    { variant: 'light', color: 'adult', class: 'font-bold bg-background text-categorical-adult' },
    {
      variant: 'light',
      color: 'older-adult',
      class: 'font-bold bg-background text-categorical-older-adult',
    },
  ],
  defaultVariants: { color: 'primary', rounded: 'base', variant: 'normal' },
});

const buttonUnselectedVariants = cva(
  'text-content-primary hover:bg-surface-hover disabled:hover:bg-transparent disabled:hover:text-inherit disabled:cursor-not-allowed disabled:opacity-25',
  {
    variants: {
      variant: {
        normal: '',
        light: '',
      },
      color: {
        primary: '',
        secondary: '',
        tertiary: '',
        quaternary: '',
        foreground: '',
        error: '',
        warning: '',
        info: '',
        success: '',

        red: '',
        orange: '',
        yellow: '',
        lime: '',
        green: '',
        teal: '',
        azure: '',
        blue: '',
        violet: '',
        pink: '',

        'sdg-1': '',
        'sdg-2': '',
        'sdg-3': '',
        'sdg-4': '',
        'sdg-5': '',
        'sdg-6': '',
        'sdg-7': '',
        'sdg-8': '',
        'sdg-9': '',
        'sdg-10': '',
        'sdg-11': '',
        'sdg-12': '',
        'sdg-13': '',
        'sdg-14': '',
        'sdg-15': '',
        'sdg-16': '',
        'sdg-17': '',

        male: '',
        female: '',
        urban: '',
        rural: '',
        child: '',
        adolescent: '',
        'young-adult': '',
        adult: '',
        'older-adult': '',
      } satisfies Record<
        Exclude<
          ColorNameType<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
          'surface' | 'background'
        >,
        string
      >,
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

    compoundVariants: [
      {
        variant: 'normal',
        color: 'primary',
        class: 'hover:bg-primary-light',
      },
      { variant: 'normal', color: 'secondary', class: 'hover:bg-secondary-light' },
      { variant: 'normal', color: 'tertiary', class: 'hover:bg-tertiary-light' },
      { variant: 'normal', color: 'quaternary', class: 'hover:bg-quaternary-hover' },
      { variant: 'normal', color: 'foreground', class: 'hover:bg-surface-hover' },
      { variant: 'normal', color: 'error', class: 'hover:bg-error-light' },
      { variant: 'normal', color: 'warning', class: 'hover:bg-warning-light' },
      { variant: 'normal', color: 'info', class: 'hover:bg-info-light' },
      { variant: 'normal', color: 'success', class: 'hover:bg-success-light' },

      { variant: 'normal', color: 'red', class: 'hover:bg-accent-red-light' },
      { variant: 'normal', color: 'orange', class: 'hover:bg-accent-orange-light' },
      { variant: 'normal', color: 'yellow', class: 'hover:bg-accent-yellow-light' },
      { variant: 'normal', color: 'lime', class: 'hover:bg-accent-lime-light' },
      { variant: 'normal', color: 'green', class: 'hover:bg-accent-green-light' },
      { variant: 'normal', color: 'teal', class: 'hover:bg-accent-teal-light' },
      { variant: 'normal', color: 'azure', class: 'hover:bg-accent-azure-light' },
      { variant: 'normal', color: 'blue', class: 'hover:bg-accent-blue-light' },
      { variant: 'normal', color: 'violet', class: 'hover:bg-accent-violet-light' },
      { variant: 'normal', color: 'pink', class: 'hover:bg-accent-pink-light' },

      { variant: 'normal', color: 'sdg-1', class: 'hover:bg-sdg-1-light' },
      { variant: 'normal', color: 'sdg-2', class: 'hover:bg-sdg-2-light' },
      { variant: 'normal', color: 'sdg-3', class: 'hover:bg-sdg-3-light' },
      { variant: 'normal', color: 'sdg-4', class: 'hover:bg-sdg-4-light' },
      { variant: 'normal', color: 'sdg-5', class: 'hover:bg-sdg-5-light' },
      { variant: 'normal', color: 'sdg-6', class: 'hover:bg-sdg-6-light' },
      { variant: 'normal', color: 'sdg-7', class: 'hover:bg-sdg-7-light' },
      { variant: 'normal', color: 'sdg-8', class: 'hover:bg-sdg-8-light' },
      { variant: 'normal', color: 'sdg-9', class: 'hover:bg-sdg-9-light' },
      { variant: 'normal', color: 'sdg-10', class: 'hover:bg-sdg-10-light' },
      { variant: 'normal', color: 'sdg-11', class: 'hover:bg-sdg-11-light' },
      { variant: 'normal', color: 'sdg-12', class: 'hover:bg-sdg-12-light' },
      { variant: 'normal', color: 'sdg-13', class: 'hover:bg-sdg-13-light' },
      { variant: 'normal', color: 'sdg-14', class: 'hover:bg-sdg-14-light' },
      { variant: 'normal', color: 'sdg-15', class: 'hover:bg-sdg-15-light' },
      { variant: 'normal', color: 'sdg-16', class: 'hover:bg-sdg-16-light' },
      { variant: 'normal', color: 'sdg-17', class: 'hover:bg-sdg-17-light' },

      { variant: 'normal', color: 'male', class: 'hover:bg-categorical-male-light' },
      { variant: 'normal', color: 'female', class: 'hover:bg-categorical-female-light' },
      { variant: 'normal', color: 'urban', class: 'hover:bg-categorical-urban-light' },
      { variant: 'normal', color: 'rural', class: 'hover:bg-categorical-rural-light' },
      { variant: 'normal', color: 'child', class: 'hover:bg-categorical-child-light' },
      {
        variant: 'normal',
        color: 'adolescent',
        class: 'hover:bg-categorical-adolescent-light',
      },
      {
        variant: 'normal',
        color: 'young-adult',
        class: 'hover:bg-categorical-young-adult-light',
      },
      { variant: 'normal', color: 'adult', class: 'hover:bg-categorical-adult-light' },
      {
        variant: 'normal',
        color: 'older-adult',
        class: 'hover:bg-categorical-older-adult-light',
      },

      {
        variant: 'light',
        color: 'primary',
        class: 'hover:text-primary disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'secondary',
        class: 'hover:text-secondary disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'tertiary',
        class: 'hover:text-tertiary disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'quaternary',
        class: 'hover:text-quaternary disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'foreground',
        class: 'hover:text-foreground disabled:hover:text-inherit',
      },
      { variant: 'light', color: 'error', class: 'hover:text-error disabled:hover:text-inherit' },
      {
        variant: 'light',
        color: 'warning',
        class: 'hover:text-warning disabled:hover:text-inherit',
      },
      { variant: 'light', color: 'info', class: 'hover:text-info disabled:hover:text-inherit' },
      {
        variant: 'light',
        color: 'success',
        class: 'hover:text-success disabled:hover:text-inherit',
      },

      {
        variant: 'light',
        color: 'red',
        class: 'hover:text-accent-red disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'orange',
        class: 'hover:text-accent-orange disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'yellow',
        class: 'hover:text-accent-yellow disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'lime',
        class: 'hover:text-accent-lime disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'green',
        class: 'hover:text-accent-green disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'teal',
        class: 'hover:text-accent-teal disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'azure',
        class: 'hover:text-accent-azure disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'blue',
        class: 'hover:text-accent-blue disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'violet',
        class: 'hover:text-accent-violet disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'pink',
        class: 'hover:text-accent-pink disabled:hover:text-inherit',
      },

      { variant: 'light', color: 'sdg-1', class: 'hover:text-sdg-1 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-2', class: 'hover:text-sdg-2 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-3', class: 'hover:text-sdg-3 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-4', class: 'hover:text-sdg-4 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-5', class: 'hover:text-sdg-5 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-6', class: 'hover:text-sdg-6 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-7', class: 'hover:text-sdg-7 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-8', class: 'hover:text-sdg-8 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-9', class: 'hover:text-sdg-9 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-10', class: 'hover:text-sdg-10 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-11', class: 'hover:text-sdg-11 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-12', class: 'hover:text-sdg-12 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-13', class: 'hover:text-sdg-13 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-14', class: 'hover:text-sdg-14 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-15', class: 'hover:text-sdg-15 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-16', class: 'hover:text-sdg-16 disabled:hover:text-inherit' },
      { variant: 'light', color: 'sdg-17', class: 'hover:text-sdg-17 disabled:hover:text-inherit' },
      {
        variant: 'light',
        color: 'male',
        class: 'hover:text-categorical-male disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'female',
        class: 'hover:text-categorical-female disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'urban',
        class: 'hover:text-categorical-urban disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'rural',
        class: 'hover:text-categorical-rural disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'child',
        class: 'hover:text-categorical-child disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'adolescent',
        class: 'hover:text-categorical-adolescent disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'young-adult',
        class: 'hover:text-categorical-young-adult disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'adult',
        class: 'hover:text-categorical-adult disabled:hover:text-inherit',
      },
      {
        variant: 'light',
        color: 'older-adult',
        class: 'hover:text-categorical-older-adult disabled:hover:text-inherit',
      },
    ],
    defaultVariants: { color: 'primary', rounded: 'base', variant: 'normal' },
  },
);

/**
 * Shows a few short options next to each other, and lets people choose one. Use it to change a view or a filter right away.
 *
 * For options with longer text, or in a form, use `RadioGroup`. For more options, use `DropdownSelect`. To turn one thing on or off, use `Switch`. To move between parts of a page, use `Tabs`.
 *
 * Use `defaultValue` if the control can keep its own state, and `value` with `onValueChange` if you keep the state yourself. Without either, the first option is selected. Set an `aria-label` or `aria-labelledby`, so that screen readers say what the options are about.
 */
function SegmentedControl(
  props: {
    /** The options, in the order in which they are shown. `label` is what people see, `value` is what `onValueChange` gets, and `disabled` turns off one option. */
    options: {
      label: React.ReactNode;
      value: string;
      disabled?: boolean;
    }[];
    /** Value of the option that is selected at the start, if the control can keep its own state. */
    defaultValue?: string;
    /** Value of the option that is selected now. Use it with `onValueChange` if you keep the state yourself. */
    value?: string;
    /** Runs with the value of the option that people click. */
    onValueChange?: (value: string) => void;
    /** Classes for the element around the options. */
    className?: string;
    /** Name of the control for screen readers, such as "View". */
    'aria-label'?: string;
    /** The `id` of the text on the page that names the control. Use it instead of `aria-label`. */
    'aria-labelledby'?: string;
    /**
     * Space between the options and the edge of the control. It only changes the `light` variant.
     * @default base
     */
    size?: 'sm' | 'base';
    /** Turns off all options. */
    disabled?: boolean;
    /** Inline styles for the parts: `items` for every option and `active` for the selected one. */
    styles?: {
      active?: React.CSSProperties;
      items?: React.CSSProperties;
    };
    /** Classes for the parts: `control` for the element around the options, `items` for every option and `active` for the selected one. */
    classNames?: {
      control?: string;
      items?: string;
      active?: string;
    };
  } & VariantProps<typeof buttonSelectedVariants>,
) {
  const {
    options,
    defaultValue,
    onValueChange,
    className,
    size,
    variant,
    color,
    value,
    disabled,
    rounded,
    styles,
    classNames,
  } = props;
  const [selected, setSelected] = useState(value || defaultValue || options[0]?.value);

  const handleSelect = (value: string) => {
    if (!props.value) setSelected(value);
    onValueChange?.(value);
  };

  const setSelectedEffect = useEffectEvent((value?: string) => {
    setSelected(value || defaultValue || options[0]?.value);
  });

  useEffect(() => {
    setSelectedEffect(value);
  }, [value]);

  const activeValue = value || selected || options[0]?.value;

  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset would change the element
    <div
      role='group'
      aria-label={props['aria-label']}
      aria-labelledby={props['aria-labelledby']}
      className={cn(
        segmentedButtonVariants({ size, variant, rounded }),
        className,
        classNames?.control,
      )}
    >
      {options.map((option) => (
        <button
          disabled={disabled || option.disabled}
          type='button'
          aria-pressed={activeValue === option.value}
          key={option.value}
          onClick={() => handleSelect(option.value)}
          className={cn(
            'rounded-sm px-4 py-2 text-sm transition-all duration-200',
            activeValue === option.value
              ? buttonSelectedVariants({ color, rounded, variant })
              : buttonUnselectedVariants({ color, rounded, variant }),
            classNames?.items,
            activeValue === option.value && classNames?.active,
          )}
          style={
            styles?.items || (activeValue === option.value && styles?.active)
              ? {
                  ...(styles?.items || {}),
                  ...(activeValue === option.value ? styles?.active : {}),
                }
              : undefined
          }
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export { SegmentedControl };
