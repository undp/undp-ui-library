import { expect, test } from 'vitest';
import * as library from '@/index';

test('LazyMount is exported at runtime', () => {
  expect(typeof (library as Record<string, unknown>).LazyMount).toBe('function');
});
