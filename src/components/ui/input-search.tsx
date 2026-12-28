import { SearchIcon } from 'lucide-react';
import React from 'react';
import { cn } from '@/lib/utils';
import { Button, type ButtonColor } from './button';
import { Input } from './input';

const Search = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<'input'> & {
    inputVariant?: 'light' | 'normal';
    inputClassName?: string;
    buttonClassName?: string;
    buttonColor?: ButtonColor;
    rounded?: 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
    showSearchButton?: boolean;
    searchOnlyOnClick?: boolean;
    buttonChildren?: React.ReactNode;
    inputSize?: 'sm' | 'base';
    onSearch?: (d?: string) => void;
  }
>(
  (
    {
      className,
      inputClassName,
      buttonClassName,
      onSearch,
      searchOnlyOnClick,
      buttonColor,
      buttonChildren,
      showSearchButton,
      inputVariant,
      inputSize,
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
            variant={inputVariant}
            type='text'
            className={inputClassName}
            onChange={(d) => {
              setTypedValue(d.target.value);
              onChange?.(d);
              if (!searchOnlyOnClick) {
                onSearch?.(d.target.value);
              }
            }}
            inputSize={inputSize}
            rounded={rounded}
            onKeyDown={(event) => {
              onKeyDown?.(event);
              const buttonWillSearch = showSearchButton !== false && event.currentTarget.form;
              if (event.key === 'Enter' && !buttonWillSearch) {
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
              buttonClassName,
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
