import { act, render, renderHook, screen } from '@testing-library/react';
import { useEffect } from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Toaster } from '@/components/ui/toaster';
import { reducer, toast, useToast } from '../use-toast';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  const { result } = renderHook(() => useToast());
  act(() => {
    result.current.dismiss();
    vi.runAllTimers();
  });
  expect(result.current.toasts).toEqual([]);
  vi.useRealTimers();
});

describe('reducer', () => {
  const toastA = { id: 'a', title: 'A', open: true };
  const toastB = { id: 'b', title: 'B', open: true };
  const state = { toasts: [toastA, toastB] };

  test('adds a toast', () => {
    expect(reducer({ toasts: [] }, { type: 'ADD_TOAST', toast: toastA })).toEqual({
      toasts: [toastA],
    });
  });

  test('keeps only the newest toast', () => {
    expect(reducer({ toasts: [toastA] }, { type: 'ADD_TOAST', toast: toastB })).toEqual({
      toasts: [toastB],
    });
  });

  test('updates only the toast with the same id', () => {
    expect(reducer(state, { type: 'UPDATE_TOAST', toast: { id: 'b', title: 'New' } })).toEqual({
      toasts: [toastA, { ...toastB, title: 'New' }],
    });
  });

  test.each([
    ['one toast', 'b', [true, false]],
    ['all toasts', undefined, [false, false]],
  ])('dismiss closes %s and keeps them in the list', (_name, toastId, open) => {
    const { toasts } = reducer(state, { type: 'DISMISS_TOAST', toastId });
    expect(toasts.map((item) => item.open)).toEqual(open);
  });

  test.each([
    ['one toast', 'b', [toastA]],
    ['all toasts', undefined, []],
  ])('remove deletes %s', (_name, toastId, toasts) => {
    expect(reducer(state, { type: 'REMOVE_TOAST', toastId })).toEqual({ toasts });
  });
});

test('shows a toast that is created outside the component', () => {
  const { result } = renderHook(() => useToast());
  expect(result.current.toasts).toEqual([]);
  let id = '';
  act(() => {
    ({ id } = toast({ title: 'Saved' }));
  });
  expect(result.current.toasts).toMatchObject([{ id, title: 'Saved', open: true }]);
});

test('update changes the toast and keeps its id', () => {
  const { result } = renderHook(() => useToast());
  act(() => {
    const { id, update } = toast({ title: 'Saving', description: 'Wait' });
    update({ id: 'other', title: 'Saved' });
    expect(id).not.toBe('other');
  });
  expect(result.current.toasts).toMatchObject([{ title: 'Saved', description: 'Wait' }]);
  expect(result.current.toasts[0].id).not.toBe('other');
});

test('dismiss closes the toast first and removes it later', () => {
  const { result } = renderHook(() => useToast());
  act(() => toast({ title: 'Saved' }).dismiss());
  expect(result.current.toasts).toMatchObject([{ title: 'Saved', open: false }]);
  act(() => {
    vi.runAllTimers();
  });
  expect(result.current.toasts).toEqual([]);
});

test('dismiss from the hook closes only the toast with that id', () => {
  const { result } = renderHook(() => useToast());
  act(() => {
    result.current.toast({ title: 'Saved' });
  });
  act(() => result.current.dismiss('other'));
  expect(result.current.toasts[0].open).toBe(true);
  act(() => result.current.dismiss(result.current.toasts[0].id));
  expect(result.current.toasts[0].open).toBe(false);
});

test('closes when the toast asks to close', () => {
  const { result } = renderHook(() => useToast());
  act(() => {
    toast({ title: 'Saved' });
  });
  act(() => result.current.toasts[0].onOpenChange?.(true));
  expect(result.current.toasts[0].open).toBe(true);
  act(() => result.current.toasts[0].onOpenChange?.(false));
  expect(result.current.toasts[0].open).toBe(false);
});

test('shows a toast that a component before the Toaster creates on first load', () => {
  function Page() {
    useEffect(() => {
      toast({ title: 'Welcome' });
    }, []);
    return null;
  }
  render(
    <>
      <Page />
      <Toaster />
    </>,
  );
  expect(screen.getByText('Welcome')).toBeTruthy();
});

test('calls the onOpenChange of the toast and still closes it', () => {
  const { result } = renderHook(() => useToast());
  const onOpenChange = vi.fn();
  act(() => {
    toast({ title: 'Saved', onOpenChange });
  });
  act(() => result.current.toasts[0].onOpenChange?.(false));
  expect(onOpenChange.mock.calls).toEqual([[false]]);
  expect(result.current.toasts[0].open).toBe(false);
});
