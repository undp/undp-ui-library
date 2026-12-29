import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Button } from '../../ui/button';
import { Arrow1, Arrow2, Download, ExternalLink } from '../animated-icons';
import { LanguageSwitcherIcon } from '../icons';

test.each([
  ['Arrow1', Arrow1, 'Chevron right icon'],
  ['Arrow2', Arrow2, 'Chevron right icon'],
  ['Download', Download, 'Download icon'],
  ['ExternalLink', ExternalLink, 'External link icon'],
  ['LanguageSwitcherIcon', LanguageSwitcherIcon, 'Language switcher icon'],
])('%s has a name when it is used on its own', (_name, Icon, title) => {
  render(<Icon />);
  expect(screen.getByTitle(title).parentElement?.tagName).toBe('svg');
});

test.each([
  ['Arrow1', Arrow1],
  ['Arrow2', Arrow2],
  ['Download', Download],
  ['ExternalLink', ExternalLink],
])('%s gets className', (_name, Icon) => {
  const { container } = render(<Icon className='my-icon' />);
  expect(container.firstElementChild?.classList.contains('my-icon')).toBe(true);
});

test.each([
  ['Download', Download, ['20', '40']],
  ['ExternalLink', ExternalLink, ['20', '20']],
])('size sets the width and height of %s', (_name, Icon, size) => {
  const { container } = render(<Icon size={20} />);
  const icon = container.firstElementChild;
  expect([icon?.getAttribute('width'), icon?.getAttribute('height')]).toEqual(size);
});

test.each([
  'arrow',
  'download',
  'external-link',
] as const)('the %s icon of a button is hidden, so only the text names the button', (endIcon) => {
  render(<Button endIcon={endIcon}>Report</Button>);
  const button = screen.getByRole('button', { name: 'Report' });
  expect(button.querySelector('svg')?.closest('[aria-hidden="true"]')).not.toBeNull();
});
