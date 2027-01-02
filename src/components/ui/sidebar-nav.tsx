import { cva, type VariantProps } from 'class-variance-authority';
import React, { useEffect, useEffectEvent, useMemo } from 'react';

import { cn } from '@/lib/utils';

const sidebarVariants = cva('w-full @2xl:w-1/2 @3xl:w-1/3 @7xl:w-1/4 @8xl:w-1/5', {
  variants: {
    /**
     * Look of the menu: `background` is a grey block, `border` has a line on the right and `noEffect` has neither.
     * @default background
     */
    variant: {
      noEffect: '',
      background: 'bg-surface',
      border: 'border-r border-r-stroke',
    },
  },
  defaultVariants: { variant: 'background' },
});
interface SidebarPropsType
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'>,
    VariantProps<typeof sidebarVariants> {
  /** The `value` of the active item at the start, if the menu can keep its own state. */
  defaultValue?: string;
  /** The `value` of the active item. Use it with `onValueChange` if you keep the state yourself, for example in the address of the page. */
  activeValue?: string;
  /** Classes for the items: `controls` for every item, `active` for the active item and `hover` for the item under the mouse. Without classes in `active`, people can't see which item is active. */
  classNames?: {
    active?: string;
    controls?: string;
    hover?: string;
  };
  /** Runs with the `value` of the item that people click. Open the page here. */
  onValueChange?: (value: string) => void;
}

const SidebarContext = React.createContext<{
  selectedValue?: string;
  activeValue?: string;
  classNames?: {
    active?: string;
    controls?: string;
    hover?: string;
  };
  onValueChange: (value: string) => void;
}>({
  selectedValue: undefined,
  classNames: undefined,
  activeValue: undefined,
  onValueChange: () => {},
});

/**
 * A menu at the side of the page, for the pages or parts of one section.
 *
 * For the main menu of a site, use `Header`. For a few parts of the same page, use `Tabs`.
 *
 * Put a `SidebarItem` in it for each page, and set `classNames.active` to show which one is active. Its width follows the space around it: the full width where there is little space, and a fifth to a half of it where there is more.
 */
const Sidebar = React.forwardRef<HTMLDivElement, SidebarPropsType>(
  (
    {
      className,
      children,
      variant,
      defaultValue,
      activeValue,
      classNames,
      onValueChange,
      ...props
    },
    ref,
  ) => {
    const [selectedValue, setSelectedValue] = React.useState<string>(
      activeValue || defaultValue || '',
    );
    const handleValueChange = React.useCallback(
      (itemValue: string) => {
        setSelectedValue(activeValue || itemValue);
        onValueChange?.(itemValue);
      },
      [onValueChange, activeValue],
    );

    const setSelectedValueEffect = useEffectEvent((activeValue?: string) => {
      setSelectedValue(activeValue || defaultValue || '');
    });

    useEffect(() => {
      setSelectedValueEffect(activeValue);
    }, [activeValue]);

    const contextValue = useMemo(
      () => ({
        activeValue,
        classNames,
        selectedValue,
        onValueChange: handleValueChange,
      }),
      [activeValue, classNames, selectedValue, handleValueChange],
    );

    return (
      <SidebarContext.Provider value={contextValue}>
        <div className='@container w-full'>
          <div className={cn(sidebarVariants({ variant }), className)} ref={ref} {...props}>
            {children}
          </div>
        </div>
      </SidebarContext.Provider>
    );
  },
);
Sidebar.displayName = 'Sidebar';

const getHoverClass = (hoverItemClass?: string) => {
  if (!hoverItemClass) return 'hover:bg-surface-hover';
  return hoverItemClass
    .trim()
    .split(/\s+/)
    .map((name) => (name.includes('hover:') ? name : `hover:${name}`))
    .join(' ');
};

/** One page in the menu. It is a button, not a link. */
const SidebarItem = React.forwardRef<
  HTMLButtonElement,
  React.HTMLAttributes<HTMLButtonElement> & {
    /** Name of the item in `defaultValue`, `activeValue` and `onValueChange`. Without it, the item can't become active. */
    value?: string;
  }
>(({ className, children, value, onClick, ...props }, ref) => {
  const { selectedValue, classNames, onValueChange } = React.useContext(SidebarContext);
  return (
    <button
      type='button'
      aria-current={value && selectedValue === value ? 'page' : undefined}
      {...props}
      ref={ref}
      className={cn(
        'flex w-full cursor-pointer items-center gap-2 border-0 bg-transparent p-4 text-base text-content-primary',
        getHoverClass(classNames?.hover),
        className,
        classNames?.controls,
        selectedValue === value && classNames?.active,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (value) {
          onValueChange(value);
        }
      }}
    >
      {children}
    </button>
  );
});
SidebarItem.displayName = 'SidebarItem';

export { Sidebar, SidebarItem };
