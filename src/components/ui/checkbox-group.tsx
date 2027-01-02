import type { Checkbox as CheckboxPrimitive } from 'radix-ui';
import React from 'react';
import { cn } from '@/lib/utils';
import { Checkbox, type CheckboxVariantPropsType } from './checkbox';

interface CheckboxGroupPropsType
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onValueChange' | 'color'> {
  /** Values that are selected at the start, if the group can keep its own state. */
  defaultValue?: string[];
  /** Values that are selected now. Use it with `onValueChange` if you keep the state yourself. */
  value?: string[];
  /** Runs with all selected values, in the order in which people selected them. */
  onValueChange?: (value: string[]) => void;
  /**
   * Colour of the border and the tick of every checkbox.
   * @default primary
   */
  color?: CheckboxVariantPropsType['color'];
  /**
   * How round the corners of the boxes are.
   * @default base
   */
  rounded?: CheckboxVariantPropsType['rounded'];
  /**
   * Thickness of the border and the tick.
   * @default normal
   */
  borderWeight?: CheckboxVariantPropsType['borderWeight'];
  /** Classes for the parts of every checkbox: `label` for the text, `checkbox` for the box and `icon` for the tick. `className` goes to the element around the checkboxes. */
  classNames?: {
    label?: string;
    checkbox?: string;
    icon?: string;
  };
}

// Context for sharing state between CheckboxGroup and CheckboxGroupItem
const CheckboxGroupContext = React.createContext<{
  selectedValues: string[];
  onValueChange: (value: string, checked: boolean) => void;
  color?: CheckboxVariantPropsType['color'];
  rounded?: CheckboxVariantPropsType['rounded'];
  borderWeight?: CheckboxVariantPropsType['borderWeight'];
  classNames?: {
    label?: string;
    checkbox?: string;
    icon?: string;
  };
}>({
  selectedValues: [],
  onValueChange: () => {},
  color: undefined,
  rounded: undefined,
  borderWeight: undefined,
  classNames: undefined,
});

/**
 * Lets people choose any number of options from a short list.
 *
 * For one option, use `Checkbox`. To choose only one of the options, use `RadioGroup` or `SegmentedControl`. For a long list, use `DropdownSelect` with `isMulti`.
 *
 * Put a `CheckboxGroupItem` in it for each option. Set an `aria-label` or `aria-labelledby`, so that screen readers say what the options are about. The options are in a row: add the class `flex-col` to put them below each other.
 */
const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupPropsType>(
  (
    {
      className,
      classNames,
      children,
      value,
      rounded,
      borderWeight,
      color,
      onValueChange,
      defaultValue,
      ...props
    },
    ref,
  ) => {
    // Internal state for uncontrolled usage
    const [internalValue, setInternalValue] = React.useState<string[]>(defaultValue || []);

    // Use either controlled or uncontrolled value
    const selectedValues = value !== undefined ? value : internalValue;

    // Handler for checkbox changes
    const handleValueChange = React.useCallback(
      (itemValue: string, isChecked: boolean) => {
        const newValue = isChecked
          ? [...selectedValues, itemValue]
          : selectedValues.filter((selectedValue) => selectedValue !== itemValue);

        // Update internal state if uncontrolled
        if (value === undefined) {
          setInternalValue(newValue);
        }

        // Call onValueChange handler if provided
        onValueChange?.(newValue);
      },
      [selectedValues, value, onValueChange],
    );

    // Context to pass down the handler and selected values
    const contextValue = React.useMemo(
      () => ({
        selectedValues,
        color,
        rounded,
        borderWeight,
        classNames,
        onValueChange: handleValueChange,
      }),
      [selectedValues, handleValueChange, color, rounded, borderWeight, classNames],
    );

    return (
      <CheckboxGroupContext.Provider value={contextValue}>
        {/** biome-ignore lint/a11y/useSemanticElements: a fieldset would change the element and its ref */}
        <div
          role='group'
          {...props}
          className={cn('flex flex-row flex-wrap gap-x-4 gap-y-2', className)}
          ref={ref}
        >
          {children}
        </div>
      </CheckboxGroupContext.Provider>
    );
  },
);
CheckboxGroup.displayName = 'CheckboxGroup';

interface CheckboxGroupItemPropsType
  extends Omit<
    React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
    'value' | 'checked' | 'defaultChecked'
  > {
  /** Text next to the box. A click on it also changes the checkbox. Without it, set an `aria-label`. */
  label?: string;
  /** Classes for the parts of this checkbox, on top of the ones from the group: `label` for the text, `checkbox` for the box and `icon` for the tick. `className` goes to the element around them. */
  classNames?: {
    label?: string;
    checkbox?: string;
    icon?: string;
  };
  /** What the group adds to its list of values when people select this option. It must be different for each option. */
  value: string;
}

/** One option in a `CheckboxGroup`. The group decides if it is selected and which colour and border it has. */
const CheckboxGroupItem = React.forwardRef<
  React.ComponentRef<typeof CheckboxPrimitive.Root>,
  CheckboxGroupItemPropsType
>(({ value, classNames, onCheckedChange, ...props }, ref) => {
  const {
    selectedValues,
    onValueChange,
    color,
    rounded,
    borderWeight,
    classNames: groupClassNames,
  } = React.useContext(CheckboxGroupContext);

  return (
    <Checkbox
      ref={ref}
      {...props}
      classNames={{
        label: cn(groupClassNames?.label, classNames?.label),
        checkbox: cn(groupClassNames?.checkbox, classNames?.checkbox),
        icon: cn(groupClassNames?.icon, classNames?.icon),
      }}
      value={value}
      color={color === null ? undefined : color}
      rounded={rounded}
      borderWeight={borderWeight}
      checked={selectedValues.includes(value)}
      onCheckedChange={(checked) => {
        onValueChange(value, checked === true);
        onCheckedChange?.(checked);
      }}
    />
  );
});
CheckboxGroupItem.displayName = 'CheckboxGroupItem';

export { CheckboxGroup, CheckboxGroupItem };
