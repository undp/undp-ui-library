import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { ErrorState } from '../error-state';

test('renders children between the description and the action button', () => {
  render(
    <ErrorState description='Failed' actionButton={<button type='button'>Retry</button>}>
      <span>Details</span>
    </ErrorState>,
  );
  expect(screen.getByRole('alert').textContent).toMatch(/Failed\s*Details\s*Retry/);
});
