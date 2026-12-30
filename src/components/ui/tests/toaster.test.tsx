import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test } from 'vitest';
import { toast } from '@/hooks/use-toast';
import { ToastAction } from '../toast';
import { Toaster } from '../toaster';

const getToast = (title: string) => screen.getByText(title).closest('li') as HTMLElement;

afterEach(() => {
  let latest: ReturnType<typeof toast>;
  act(() => {
    latest = toast({});
  });
  act(() => latest.dismiss());
});

test('shows a toast with its description and action, and closes with its button', async () => {
  render(<Toaster />);
  expect(screen.queryByRole('listitem')).toBeNull();
  act(() => {
    toast({
      title: 'Report saved',
      description: 'You can share it now',
      action: <ToastAction altText='Share the report'>Share</ToastAction>,
    });
  });
  const item = getToast('Report saved');
  expect(item.textContent).toContain('You can share it now');
  expect(item.contains(screen.getByRole('button', { name: 'Share' }))).toBe(true);

  await userEvent.click(screen.getByRole('button', { name: 'Close toast' }));
  expect(screen.queryByText('Report saved')).toBeNull();
});

test.each([
  ['success', 'lucide-circle-check-big'],
  ['error', 'lucide-circle-x'],
  ['warning', 'lucide-triangle-alert'],
  ['info', 'lucide-info'],
] as const)('a %s toast has its own icon and border', (variant, icon) => {
  render(<Toaster />);
  act(() => {
    toast({ title: 'Report', variant });
  });
  const item = getToast('Report');
  expect(screen.getByText('Report').previousElementSibling?.classList.contains(icon)).toBe(true);
  expect(item.classList.contains(`border-${variant}`)).toBe(true);
  expect(item.hasAttribute('variant')).toBe(false);
});

test('a default toast has no icon before its title', () => {
  render(<Toaster />);
  act(() => {
    toast({ title: 'Report' });
  });
  expect(screen.getByText('Report').previousElementSibling).toBeNull();
});
