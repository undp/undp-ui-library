import type { Checkbox as CheckboxPrimitive } from 'radix-ui';
import React from 'react';
import { cn } from '@/lib/utils';
import { Checkbox, type CheckboxVariantProps } from './checkbox';

interface CheckboxGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onValueChange' | 'color'> {
  defaultValue?: string[];
  value?: string[];
  onValueChange?: (value: string[]) => void;
  color?: CheckboxVariantProps['color'];
  rounded?: CheckboxVariantProps['rounded'];
  borderWeight?: CheckboxVariantProps['borderWeight'];
}

// Context for sharing state between CheckboxGroup and CheckboxGroupItem
const CheckboxGroupContext = React.createContext<{
  selectedValues: string[];
  onValueChange: (value: string, checked: boolean) => void;
  color?: CheckboxVariantProps['color'];
  rounded?: CheckboxVariantProps['rounded'];
  borderWeight?: CheckboxVariantProps['borderWeight'];
}>({
  selectedValues: [],
  onValueChange: () => {},
  color: undefined,
  rounded: undefined,
  borderWeight: undefined,
});

const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  (
    {
      className,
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
      (itemValue: string, checked: boolean) => {
        const newValue = checked
          ? [...selectedValues, itemValue]
          : selectedValues.filter((v) => v !== itemValue);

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
        onValueChange: handleValueChange,
      }),
      [selectedValues, handleValueChange, color, rounded, borderWeight],
    );

    return (
      <CheckboxGroupContext.Provider value={contextValue}>
        <div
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

interface CheckboxGroupItemProps
  extends Omit<React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>, 'value'> {
  label?: string;
  labelClassName?: string;
  checkBoxClassName?: string;
  checkIconClassName?: string;
  value: string;
}

const CheckboxGroupItem = React.forwardRef<
  React.ComponentRef<typeof CheckboxPrimitive.Root>,
  CheckboxGroupItemProps
>(({ value, ...props }, ref) => {
  const { selectedValues, onValueChange, color, rounded, borderWeight } =
    React.useContext(CheckboxGroupContext);

  return (
    <Checkbox
      ref={ref}
      {...props}
      value={value}
      color={color === null ? undefined : color}
      rounded={rounded}
      borderWeight={borderWeight}
      checked={selectedValues.includes(value)}
      onCheckedChange={(checked) => onValueChange(value, checked === true)}
    />
  );
});
CheckboxGroupItem.displayName = 'CheckboxGroupItem';

export { CheckboxGroup, CheckboxGroupItem };
