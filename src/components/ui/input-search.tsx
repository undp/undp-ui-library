import { SearchIcon } from 'lucide-react';
import React from 'react';
import { cn } from '@/lib/utils';
import { Button, type ButtonColorType } from './button';
import { Input } from './input';

/**
 * A text field for searching or filtering, with a search button.
 *
 * To choose from a list of options, use `DropdownSelect` with `isSearchable`. For other text, use `Input`.
 *
 * Give it an `aria-label` or a `Label`, because screen readers don't get the placeholder. Without a `placeholder`, the field shows "Search...". Use `defaultValue` if the field can keep its own text, and `value` with `onChange` if you keep the text yourself.
 */
const Search = React.forwardRef<
  HTMLInputElement,
  Omit<React.ComponentProps<'input'>, 'size'> & {
    /**
     * Look of the border: `light` is thin and grey, `normal` is thick and dark.
     * @default normal
     */
    borderWeight?: 'light' | 'normal';
    /** Classes for the parts: `input` for the field and `button` for the search button. `className` goes to the element around them. */
    classNames?: {
      input?: string;
      button?: string;
    };
    /** Background of the search button. Without it, the button is transparent. */
    buttonColor?: ButtonColorType;
    /**
     * How round the corners are. It doesn't change the button.
     * @default base
     */
    rounded?: 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
    /**
     * `false` hides the search button, for example when the results change while people type.
     * @default true
     */
    showSearchButton?: boolean;
    /**
     * `true` searches only when people press Enter or the button. Use it when each search has to load data. Otherwise `onSearch` runs each time the text changes.
     * @default false
     */
    isSearchOnlyOnClick?: boolean;
    /** Text or icon for the search button, instead of the magnifying glass. It also removes the magnifying glass in the empty field. */
    buttonChildren?: React.ReactNode;
    /**
     * Height of the field. The text stays the same size.
     * @default base
     */
    size?: 'sm' | 'base';
    /** Runs with the text to search for. `isSearchOnlyOnClick` decides when. */
    onSearch?: (query?: string) => void;
  }
>(
  (
    {
      className,
      classNames,
      onSearch,
      isSearchOnlyOnClick,
      buttonColor,
      buttonChildren,
      showSearchButton,
      borderWeight,
      size,
      rounded,
      placeholder,
      value,
      defaultValue,
      onChange,
      onFocus,
      onBlur,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const [typedValue, setTypedValue] = React.useState(defaultValue);
    const currentValue = value ?? typedValue;
    const query = currentValue === undefined ? undefined : String(currentValue);
    const [isFocused, setIsFocused] = React.useState(false);
    return (
      <div className={cn('flex items-stretch gap-0', className)}>
        <div className='relative w-full'>
          <Input
            {...props}
            ref={ref}
            value={value}
            defaultValue={defaultValue}
            borderWeight={borderWeight}
            type='text'
            className={classNames?.input}
            onChange={(event) => {
              setTypedValue(event.target.value);
              onChange?.(event);
              if (!isSearchOnlyOnClick) {
                onSearch?.(event.target.value);
              }
            }}
            size={size}
            rounded={rounded}
            onKeyDown={(event) => {
              onKeyDown?.(event);
              const isSearchByButton = showSearchButton !== false && event.currentTarget.form;
              if (event.key === 'Enter' && !isSearchByButton) {
                onSearch?.(query);
              }
            }}
            onFocus={(event) => {
              setIsFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setIsFocused(false);
              onBlur?.(event);
            }}
          />
          {!isFocused && (query === '' || !query) && (
            <div className='pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3'>
              {!buttonChildren ? (
                <SearchIcon className='mr-2 h-4 w-4 text-content-placeholder' />
              ) : null}
              <span className='text-content-placeholder'>{placeholder || 'Search...'}</span>
            </div>
          )}
        </div>
        {showSearchButton === false ? null : (
          <Button
            type='submit'
            aria-label={buttonChildren ? undefined : 'Search'}
            variant='icon'
            className={cn(
              'px-4',
              !buttonColor && 'bg-transparent text-content-primary hover:bg-foreground/5',
              classNames?.button,
            )}
            padding='none'
            color={buttonColor}
            onClick={() => {
              onSearch?.(query);
            }}
          >
            {buttonChildren || <SearchIcon className='stroke-2' />}
          </Button>
        )}
      </div>
    );
  },
);
Search.displayName = 'Search';

export { Search };
