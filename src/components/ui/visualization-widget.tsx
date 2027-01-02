import { cva, type VariantProps } from 'class-variance-authority';
import { ChevronsLeft, ChevronsRight } from 'lucide-react';
import React from 'react';
import type { ColorNameType } from '@/lib/colors';
import { cn } from '@/lib/utils';
import { Button } from './button';

/**
 * Shows a chart or a map with its settings next to it, and a bar to choose between different views.
 *
 * For charts that tell a story step by step, use `VizCarousel`. For normal content in tabs, use `Tabs`.
 *
 * Put a `VisualizationWidgetHeader` and a `VisualizationWidgetBody` in it. It is only the layout: change the content of the body yourself in the `onValueChange` of the header.
 */
const VisualizationWidget = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className={cn('@container w-full border border-stroke', className)} ref={ref} {...props}>
        {children}
      </div>
    );
  },
);
VisualizationWidget.displayName = 'VisualizationWidget';

const buttonSelectedVariants = cva('bg-background', {
  variants: {
    color: {
      primary: 'text-primary',
      secondary: 'text-secondary',
      tertiary: 'text-tertiary',
      quaternary: 'text-quaternary',
      foreground: 'text-foreground',
      error: 'text-error',
      warning: 'text-warning',
      info: 'text-info',
      success: 'text-success',

      red: 'text-accent-red',
      orange: 'text-accent-orange',
      yellow: 'text-accent-yellow',
      lime: 'text-accent-lime',
      green: 'text-accent-green',
      teal: 'text-accent-teal',
      azure: 'text-accent-azure',
      blue: 'text-accent-blue',
      violet: 'text-accent-violet',
      pink: 'text-accent-pink',

      'sdg-1': 'text-sdg-1',
      'sdg-2': 'text-sdg-2',
      'sdg-3': 'text-sdg-3',
      'sdg-4': 'text-sdg-4',
      'sdg-5': 'text-sdg-5',
      'sdg-6': 'text-sdg-6',
      'sdg-7': 'text-sdg-7',
      'sdg-8': 'text-sdg-8',
      'sdg-9': 'text-sdg-9',
      'sdg-10': 'text-sdg-10',
      'sdg-11': 'text-sdg-11',
      'sdg-12': 'text-sdg-12',
      'sdg-13': 'text-sdg-13',
      'sdg-14': 'text-sdg-14',
      'sdg-15': 'text-sdg-15',
      'sdg-16': 'text-sdg-16',
      'sdg-17': 'text-sdg-17',

      male: 'text-categorical-male',
      female: 'text-categorical-female',
      urban: 'text-categorical-urban',
      rural: 'text-categorical-rural',
      child: 'text-categorical-child',
      adolescent: 'text-categorical-adolescent',
      'young-adult': 'text-categorical-young-adult',
      adult: 'text-categorical-adult',
      'older-adult': 'text-categorical-older-adult',
    } satisfies Record<
      Exclude<
        ColorNameType<'brand' | 'status' | 'accent' | 'sdg' | 'categorical' | 'surface'>,
        'surface' | 'background'
      >,
      string
    >,
  },
  defaultVariants: { color: 'primary' },
});

const VisualizationWidgetHeaderContext = React.createContext<
  {
    selectedValue?: string;
    activeClassName?: string;
    hoverClassName?: string;
    onValueChange: (value: string) => void;
  } & VariantProps<typeof buttonSelectedVariants>
>({
  selectedValue: undefined,
  hoverClassName: undefined,
  activeClassName: undefined,
  color: undefined,
  onValueChange: () => {},
});

interface VisualizationWidgetHeaderPropsType
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'color'> {
  /** The `value` of the item that is chosen at the start. */
  defaultValue?: string;
  /** Classes for the items: `active` for the chosen one, and `hover` for the one under the mouse. */
  classNames?: {
    active?: string;
    hover?: string;
  };
  /**
   * Text colour of the chosen item.
   * @default primary
   */
  color?: VariantProps<typeof buttonSelectedVariants>['color'];
  /** Gets the `value` of the item that people click. Use it to change the content. */
  onValueChange?: (value: string) => void;
}

/** The bar at the top with the views to choose from. Put a `VisualizationWidgetHeaderItem` in it for each view. */
const VisualizationWidgetHeader = React.forwardRef<
  HTMLDivElement,
  VisualizationWidgetHeaderPropsType
>(({ className, children, defaultValue, classNames, onValueChange, color, ...props }, ref) => {
  const [selectedValue, setSelectedValue] = React.useState<string>(defaultValue || '');
  const activeClassName = classNames?.active;
  const hoverClassName = classNames?.hover;

  // Handler for checkbox changes
  const handleValueChange = React.useCallback(
    (itemValue: string) => {
      setSelectedValue(itemValue);

      // Call onValueChange handler if provided
      onValueChange?.(itemValue);
    },
    [onValueChange],
  );
  const contextValue = React.useMemo(
    () => ({
      activeClassName,
      selectedValue,
      hoverClassName,
      onValueChange: handleValueChange,
      color,
    }),
    [selectedValue, activeClassName, hoverClassName, handleValueChange, color],
  );
  return (
    <VisualizationWidgetHeaderContext.Provider value={contextValue}>
      <div className={cn('flex w-full gap-0 bg-surface-sm', className)} ref={ref} {...props}>
        {children}
      </div>
    </VisualizationWidgetHeaderContext.Provider>
  );
});
VisualizationWidgetHeader.displayName = 'VisualizationWidgetHeader';

const getHoverClass = (hoverClassName?: string) => {
  if (!hoverClassName) return 'hover:bg-background';
  return hoverClassName
    .trim()
    .split(/\s+/)
    .map((name) => (name.includes('hover:') ? name : `hover:${name}`))
    .join(' ');
};

/** A button for one view. Its `value` must be different from the other items. */
const VisualizationWidgetHeaderItem = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string }
>(({ className, children, value, onClick, ...props }, ref) => {
  const { selectedValue, activeClassName, hoverClassName, onValueChange, color } = React.useContext(
    VisualizationWidgetHeaderContext,
  );
  return (
    <button
      ref={ref}
      type='button'
      aria-pressed={selectedValue === value}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        onValueChange(value);
      }}
      className={cn(
        'flex grow cursor-pointer flex-col items-center justify-center gap-1 border-0 border-r border-r-stroke bg-surface-2xs p-3 font-medium text-content-secondary text-sm last:border-r-0',
        selectedValue === value ? cn(buttonSelectedVariants({ color }), activeClassName) : '',
        getHoverClass(hoverClassName),
        className,
      )}
    >
      {children}
    </button>
  );
});
VisualizationWidgetHeaderItem.displayName = 'VisualizationWidgetHeaderItem';

/** Holds the `VisualizationWidgetBodySidebar` and the `VisualizationWidgetBodyContent`. */
const VisualizationWidgetBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      className={cn(
        'flex @3xl:max-h-[80vh] max-h-none @3xl:flex-row flex-col flex-wrap items-stretch gap-0',
        className,
      )}
      ref={ref}
      {...props}
    >
      {children}
    </div>
  );
});
VisualizationWidgetBody.displayName = 'VisualizationWidgetBody';

/** The settings next to the chart, such as filters. In a wide space, people can close it with a button. In a small space, it is always open above the chart, and there is no button. */
const VisualizationWidgetBodySidebar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    /** The button that closes the sidebar. It is on by default: use `isEnabled: false` to remove it. `triggerButtonChildren` replaces the arrows, and `isDefaultCollapsed` closes the sidebar at the start in a wide space. */
    collapsible?: {
      isEnabled: boolean;
      triggerButtonChildren?: React.ReactNode;
      isDefaultCollapsed?: boolean;
    };
    /** Classes for the parts: `triggerButton` for the button that closes the sidebar. */
    classNames?: {
      triggerButton?: string;
    };
    /** Styles for the same parts as `classNames`. */
    styles?: {
      triggerButton?: React.CSSProperties;
    };
  }
>(({ className, children, collapsible, classNames, styles, ...props }, ref) => {
  const [isCollapsed, setIsCollapsed] = React.useState(collapsible?.isDefaultCollapsed || false);
  const isSidebarCollapsed = collapsible?.isEnabled !== false && isCollapsed;
  return (
    <div
      className={cn(
        'undp-scrollbar @3xl:max-h-[80vh] max-h-none w-full @3xl:border-r @3xl:border-r-stroke border-r-0 bg-surface p-4',
        isSidebarCollapsed
          ? '@3xl:w-10 @3xl:px-2 @3xl:[&>*:not(:first-child)]:hidden'
          : '@3xl:w-1/3 @7xl:w-1/4 @8xl:w-1/5',
        className,
      )}
      ref={ref}
      {...props}
    >
      <div className='relative @3xl:block hidden w-full'>
        {collapsible?.isEnabled !== false ? (
          <Button
            type='button'
            variant='icon'
            size='sm'
            padding='none'
            aria-label={collapsible?.triggerButtonChildren ? undefined : 'Sidebar'}
            aria-expanded={!isSidebarCollapsed}
            onClick={() => setIsCollapsed(!isSidebarCollapsed)}
            className={cn('absolute top-0 right-0 flex normal-case', classNames?.triggerButton)}
            rounded='full'
            style={styles?.triggerButton}
          >
            {collapsible?.triggerButtonChildren ||
              (isSidebarCollapsed ? <ChevronsRight /> : <ChevronsLeft />)}
          </Button>
        ) : null}
      </div>
      {children}
    </div>
  );
});
VisualizationWidgetBodySidebar.displayName = 'VisualizationWidgetBodySidebar';

/** The chart, map or table. */
const VisualizationWidgetBodyContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <div
      className={cn(
        'undp-scrollbar flex @3xl:max-h-[80vh] max-h-none w-full flex-1 flex-wrap bg-background',
        className,
      )}
      ref={ref}
      {...props}
    >
      {children}
    </div>
  );
});
VisualizationWidgetBodyContent.displayName = 'VisualizationWidgetBodyContent';

export {
  VisualizationWidget,
  VisualizationWidgetBody,
  VisualizationWidgetBodyContent,
  VisualizationWidgetBodySidebar,
  VisualizationWidgetHeader,
  VisualizationWidgetHeaderItem,
};
