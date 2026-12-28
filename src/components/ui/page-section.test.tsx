import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { PageSection } from './page-section';

test('quaternary uses reverse text', () => {
  render(
    <PageSection backgroundColor='quaternary' data-testid='section'>
      Content
    </PageSection>,
  );
  const { classList } = screen.getByTestId('section');
  expect(classList.contains('text-content-primary')).toBe(false);
  expect(classList.contains('text-content-reverse')).toBe(true);
});
