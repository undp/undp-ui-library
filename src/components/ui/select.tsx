/** biome-ignore-all lint/suspicious/noExplicitAny: Any for some of the type tht does not exist */
import { cva, type VariantProps } from 'class-variance-authority';
import { Check, ChevronDown, ChevronUp, X } from 'lucide-react';
import { useId } from 'react';
import type { JSX } from 'react/jsx-runtime';
import type {
  GroupBase,
  MultiValue as MultiValueOptionType,
  OnChangeValue as OnChangeValueType,
  OptionProps,
  SingleValue as SingleValueOptionType,
} from 'react-select';
import Select, { components, createFilter, type Props } from 'react-select';
import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';
import { Checkbox } from './checkbox';

const MultiValue = (props: any) => {
  const { index, getValue, selectProps } = props;
  const maxNoOfTags = selectProps.maxNoOfTags ?? Infinity;
  const selectedValues = getValue();

  if (index < maxNoOfTags) {
    return <components.MultiValue {...props} />;
  }

  if (index === maxNoOfTags) {
    const noOfHiddenTags = selectedValues.length - maxNoOfTags;
    return <div className='ml-1 text-sm'>+{noOfHiddenTags}</div>;
  }

  return null;
};

interface BaseOptionType {
  value: string | number;
  label: string | number;
}

const selectVariants = cva('text-sm! rounded-none!', {
  variants: {
    borderWeight: {
      light: 'border! border-stroke!',
      normal: 'border-2! border-foreground!',
    },
    size: {
      sm: 'p-0! min-h-[40px]!',
      base: 'min-h-[48px]! px-0! py-0.5!',
    },
    isDisabled: {
      true: 'opacity-disabled! cursor-not-allowed!',
      false: 'bg-background!',
    },
  },
  defaultVariants: {
    borderWeight: 'normal',
    size: 'base',
    isDisabled: false,
  },
});

const iconVariants = cva('h-6 w-6', {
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
    } satisfies Record<
      Exclude<
        ColorNameType<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
        'background'
      >,
      string
    >,
  },
  defaultVariants: {
    color: 'primary',
  },
});

interface SelectPropsType<
  Option extends BaseOptionType = BaseOptionType,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
> extends Props<Option, IsMulti, Group> {
  /** With `isMulti`, cuts off long names of selected options in the field. */
  isLabelTruncated?: boolean;
  /**
   * Look of the border: `light` is thin and grey, `normal` is thick and dark.
   * @default normal
   */
  borderWeight?: 'light' | 'normal';
  /**
   * Height of the field. The text stays the same size.
   * @default base
   */
  size?: 'sm' | 'base';
  /** With `isMulti`, how many selected options the field shows before it says "+2". Without it, the field shows all of them. */
  maxNoOfTags?: number;
  /**
   * Colour of the arrow and the tick or checkbox of selected options.
   * @default primary
   */
  color?: VariantProps<typeof iconVariants>['color'];
  /** With `isMulti`, shows a checkbox for every option. `false` shows a tick for the selected options only. */
  showCheck?: boolean;
}

interface CustomSelectPropsType {
  color?: VariantProps<typeof iconVariants>['color'];
  showCheck?: boolean;
  maxNoOfTags?: number;
}

function DropdownIndicator(props: any) {
  const { selectProps } = props;
  const color = selectProps.color;
  return (
    <components.DropdownIndicator {...props}>
      {selectProps.menuIsOpen ? (
        <ChevronUp className={iconVariants({ color })} strokeWidth={2} />
      ) : (
        <ChevronDown className={iconVariants({ color })} strokeWidth={2} />
      )}
    </components.DropdownIndicator>
  );
}

function SelectOption<Option, IsMulti extends boolean, Group extends GroupBase<Option>>(
  props: OptionProps<Option, IsMulti, Group>,
) {
  const { color, showCheck, isMulti } = props.selectProps as typeof props.selectProps &
    CustomSelectPropsType;
  return (
    <components.Option {...props}>
      <div className='flex items-center justify-between gap-2'>
        {props.label}
        {showCheck && isMulti ? (
          <span inert>
            <Checkbox checked={props.isSelected} color={color ?? undefined} />
          </span>
        ) : (
          props.isSelected && (
            <Check strokeWidth={2} className={cn(iconVariants({ color }), 'h-6 w-6 shrink-0')} />
          )
        )}
      </div>
    </components.Option>
  );
}

function MultiValueRemove(props: any) {
  const { css, ...innerProps } = props.innerProps;
  return (
    <button
      {...innerProps}
      type='button'
      tabIndex={-1}
      className='rounded bg-transparent p-1.5 text-content-secondary hover:text-error'
    >
      <X size={14} />
    </button>
  );
}

/**
 * Lets people choose from a list that opens below the field. Use it for a long list, or where there is little space.
 *
 * For a few options, use `RadioGroup`, `CheckboxGroup` or `SegmentedControl`, because people see those without a click. For a menu with actions, use `DropdownMenu`.
 *
 * Put the options in `options`, or in groups of `{ label, options }`. `value`, `defaultValue` and `onChange` use the whole option, not only its `value`. That is why it has `onChange` and not `onValueChange`. Set `inputId` and use it in the `htmlFor` of a `Label`, or set an `aria-label`. It is built on react-select and takes all of its props. A part that you name in `classNames` loses the design system classes of that part.
 */
function DropdownSelect<
  Option extends BaseOptionType = BaseOptionType,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
>({
  className,
  classNames,
  borderWeight,
  size,
  isLabelTruncated,
  placeholder,
  maxNoOfTags,
  isDisabled,
  components,
  isSearchable,
  color,
  showCheck = true,
  hideSelectedOptions = false,
  closeMenuOnSelect,
  instanceId,
  ...props
}: SelectPropsType<Option, IsMulti, Group>): JSX.Element {
  const customProps: CustomSelectPropsType = {
    color,
    showCheck,
    maxNoOfTags,
  };
  const generatedId = useId();
  return (
    <Select
      {...props}
      {...customProps}
      instanceId={instanceId ?? generatedId}
      isSearchable={isSearchable}
      isDisabled={isDisabled}
      hideSelectedOptions={hideSelectedOptions}
      closeMenuOnSelect={closeMenuOnSelect ?? !props.isMulti}
      placeholder={placeholder || 'Select...'}
      classNames={{
        control: () =>
          cn(selectVariants({ borderWeight, size, isDisabled: isDisabled || false }), className),
        singleValue: (state) =>
          cn(
            'text-base',
            state.isDisabled ? 'text-content-primary! opacity-disabled!' : 'text-content-primary!',
          ),
        placeholder: () => 'text-content-placeholder! text-base',
        group: () => 'py-0!',
        indicatorSeparator: () => 'hidden!',
        groupHeading: () =>
          'font-bold! text-sm! uppercase! py-[12px]! m-0! bg-surface-md text-content-primary!',
        input: () => `text-base undp-select-input${isSearchable ? ' searchable-input' : ''}`,
        multiValue: () => 'bg-surface-xs rounded-sm border border-stroke text-base',
        multiValueLabel: () =>
          `px-1.5! py-1! text-sm text-content-primary ${isLabelTruncated ? ' max-w-[72px] truncate' : ''}`,
        multiValueRemove: () => 'hover:bg-surface-hover',
        valueContainer: () => 'px-2 py-[2px]',
        option: (state) =>
          cn(
            'bg-transparent text-base text-content-primary',
            state.isSelected
              ? 'bg-transparent! text-content-primary! hover:bg-surface-hover! '
              : 'text-content-primary hover:bg-surface-hover! hover:text-content-primary!',
            state.isFocused ? 'bg-surface-hover! ' : '',
          ),
        menu: () => 'bg-surface/90! backdrop-blur-frosted rounded-base! mt-1! border-0! p-0!',
        menuList: () => 'undp-scrollbar pt-0! pb-0!',
        ...(classNames || {}),
      }}
      components={{
        DropdownIndicator,
        MultiValue,
        MultiValueRemove,
        Option: SelectOption,
        ...(components || {}),
      }}
    />
  );
}

export type {
  BaseOptionType as OptionType,
  MultiValueOptionType,
  OnChangeValueType,
  SingleValueOptionType,
};
export { components, createFilter, DropdownSelect };
