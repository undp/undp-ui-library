import { expect, test } from 'vitest';
import type { OptionType, SingleValueOptionType, ToastActionElementType } from '@/index';
import * as library from '@/index';

test('LazyMount is exported at runtime', () => {
  expect(typeof (library as Record<string, unknown>).LazyMount).toBe('function');
});

test.each([
  'buttonVariants',
  'CalendarDayButton',
  'DrawerOverlay',
  'DrawerPortal',
  'markerVariants',
  'TableFooter',
  'ToastAction',
])('%s is exported from the main import', (name) => {
  expect(library).toHaveProperty(name);
});

test('the types for DropdownSelect and toasts are exported from the main import', () => {
  const option: SingleValueOptionType<OptionType> = { value: 1, label: 'One' };
  const action: ToastActionElementType = (
    <library.ToastAction altText='Undo'>Undo</library.ToastAction>
  );
  expect(option.value).toBe(1);
  expect(action.type).toBe(library.ToastAction);
});
