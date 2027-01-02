import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, type MockInstance, test, vi } from 'vitest';
import { CardImage } from '../card';
import { Checkbox } from '../checkbox';
import { CheckboxGroup, CheckboxGroupItem } from '../checkbox-group';
import { Dialog, DialogContent, DialogTitle } from '../dialog';
import { Drawer, DrawerContent, DrawerTitle } from '../drawer';
import { HeaderMenuDropdown } from '../header';
import { Search } from '../input-search';
import { Modal } from '../modal';
import { PageSection } from '../page-section';
import { RadioGroup, RadioGroupItem } from '../radio-group';
import { ResourceCardImage } from '../resource-card';
import { SDGCardButton } from '../sdg-card-button';
import { SegmentedControl } from '../segmented-control';
import { SliderUI } from '../slider';
import { Stepper } from '../stepper';
import {
  VisualizationWidgetBodySidebar,
  VisualizationWidgetHeader,
  VisualizationWidgetHeaderItem,
} from '../visualization-widget';

const only = (className: string) => {
  const elements = document.querySelectorAll(`.${className}`);
  expect(elements).toHaveLength(1);
  return elements[0] as HTMLElement;
};

let consoleError: MockInstance;
beforeEach(() => {
  consoleError = vi.spyOn(console, 'error');
});
afterEach(() => {
  expect(consoleError).not.toHaveBeenCalled();
  expect(document.body.innerHTML.toLowerCase()).not.toContain('classnames=');
  consoleError.mockRestore();
});

test('CardImage', () => {
  render(<CardImage src='a.png' alt='A' className='my-root' classNames={{ image: 'my-image' }} />);
  expect(only('my-image')).toBe(screen.getByRole('img'));
  expect(only('my-root')).toBe(screen.getByRole('img').parentElement);
});

test('ResourceCardImage', () => {
  render(<ResourceCardImage imageSrc='a.png' imageAlt='A' classNames={{ image: 'my-image' }} />);
  expect(only('my-image')).toBe(screen.getByRole('img'));
});

test.each([
  ['Checkbox', false],
  ['CheckboxGroupItem', true],
])('%s', (_name, isInGroup) => {
  const classNames = { label: 'my-label', checkbox: 'my-checkbox', icon: 'my-icon' };
  render(
    isInGroup ? (
      <CheckboxGroup defaultValue={['a']}>
        <CheckboxGroupItem value='a' label='A' classNames={classNames} />
      </CheckboxGroup>
    ) : (
      <Checkbox defaultChecked label='A' classNames={classNames} />
    ),
  );
  expect(only('my-label')).toBe(screen.getByText('A'));
  expect(only('my-checkbox')).toBe(screen.getByRole('checkbox'));
  expect(only('my-icon')).toBe(screen.getByRole('checkbox').querySelector('svg'));
});

test('RadioGroupItem', () => {
  render(
    <RadioGroup>
      <RadioGroupItem value='a' label='A' classNames={{ radio: 'my-radio', label: 'my-label' }} />
    </RadioGroup>,
  );
  expect(only('my-radio')).toBe(screen.getByRole('radio'));
  expect(only('my-label')).toBe(screen.getByText('A'));
});

test('Modal', () => {
  render(
    <Modal
      open
      title='Title'
      description='Description'
      footer='Footer'
      classNames={{
        title: 'my-title',
        description: 'my-description',
        footer: 'my-footer',
        overlay: 'my-overlay',
        closeButton: 'my-close',
      }}
    />,
  );
  expect(only('my-title')).toBe(screen.getByRole('heading'));
  expect(only('my-description')).toBe(screen.getByText('Description'));
  expect(only('my-footer')).toBe(screen.getByText('Footer'));
  expect(only('my-overlay')).toBe(screen.getByRole('dialog').previousElementSibling);
  expect(only('my-close')).toBe(screen.getByRole('button', { name: 'Close' }));
});

test('DialogContent', () => {
  render(
    <Dialog open>
      <DialogContent aria-describedby={undefined} classNames={{ overlay: 'my-overlay' }}>
        <DialogTitle>Title</DialogTitle>
      </DialogContent>
    </Dialog>,
  );
  expect(only('my-overlay')).toBe(screen.getByRole('dialog').previousElementSibling);
});

test('DrawerContent', () => {
  render(
    <Drawer open>
      <DrawerContent
        aria-describedby={undefined}
        classNames={{ overlay: 'my-overlay', closeButton: 'my-close' }}
      >
        <DrawerTitle>Title</DrawerTitle>
      </DrawerContent>
    </Drawer>,
  );
  expect(only('my-overlay').dataset.slot).toBe('drawer-overlay');
  expect(only('my-close')).toBe(screen.getByRole('button', { name: 'Close' }));
});

test('Search', () => {
  render(<Search classNames={{ input: 'my-input', button: 'my-button' }} />);
  expect(only('my-input')).toBe(screen.getByRole('textbox'));
  expect(only('my-button')).toBe(screen.getByRole('button', { name: 'Search' }));
});

test('PageSection', () => {
  render(<PageSection classNames={{ container: 'my-container' }}>Content</PageSection>);
  expect(only('my-container')).toBe(screen.getByText('Content'));
});

test('SDGCardButton', () => {
  render(
    <SDGCardButton index='1' text='Text' classNames={{ index: 'my-index', text: 'my-text' }} />,
  );
  expect(only('my-index')).toBe(screen.getByText('1'));
  expect(only('my-text')).toBe(screen.getByText('Text'));
});

test('SliderUI', () => {
  render(
    <SliderUI
      defaultValue={50}
      classNames={{ slider: 'my-slider', track: 'my-track', rail: 'my-rail', handle: 'my-handle' }}
    />,
  );
  expect(only('my-slider').classList.contains('rc-slider')).toBe(true);
  expect(only('my-track').classList.contains('rc-slider-track')).toBe(true);
  expect(only('my-rail').classList.contains('rc-slider-rail')).toBe(true);
  expect(only('my-handle')).toBe(screen.getByRole('slider'));
});

test('Stepper', () => {
  render(
    <Stepper
      currentStep={2}
      steps={[{ title: 'One' }, { title: 'Two' }, { title: 'Three' }]}
      classNames={{ finished: 'my-finished', active: 'my-active', unfinished: 'my-unfinished' }}
    />,
  );
  expect(only('my-finished').textContent).toContain('One');
  expect(only('my-active').textContent).toContain('Two');
  expect(only('my-unfinished').textContent).toContain('Three');
});

test('VisualizationWidgetHeader', () => {
  render(
    <VisualizationWidgetHeader
      defaultValue='a'
      classNames={{ active: 'my-active', hover: 'my-hover' }}
    >
      <VisualizationWidgetHeaderItem value='a'>A</VisualizationWidgetHeaderItem>
      <VisualizationWidgetHeaderItem value='b'>B</VisualizationWidgetHeaderItem>
    </VisualizationWidgetHeader>,
  );
  expect(only('my-active')).toBe(screen.getByText('A'));
  expect(screen.getByText('A').classList.contains('hover:my-hover')).toBe(true);
  expect(screen.getByText('B').classList.contains('hover:my-hover')).toBe(true);
});

test('VisualizationWidgetBodySidebar', () => {
  render(
    <VisualizationWidgetBodySidebar
      classNames={{ triggerButton: 'my-trigger' }}
      styles={{ triggerButton: { top: 5 } }}
    />,
  );
  expect(only('my-trigger')).toBe(screen.getByRole('button', { name: 'Sidebar' }));
  expect(only('my-trigger').style.top).toBe('5px');
});

test('HeaderMenuDropdown', async () => {
  render(
    <HeaderMenuDropdown
      label='Menu'
      items={[{ label: 'Item' }]}
      classNames={{ trigger: 'my-trigger', menu: 'my-menu', item: 'my-item' }}
      styles={{ trigger: { top: 1 }, menu: { top: 2 }, item: { top: 3 } }}
    />,
  );
  const trigger = screen.getByRole('button', { name: 'Menu' });
  await userEvent.click(trigger);
  expect(only('my-trigger')).toBe(trigger);
  expect(only('my-menu').contains(only('my-item'))).toBe(true);
  expect(only('my-item').tagName).toBe('A');
  expect(['my-trigger', 'my-menu', 'my-item'].map((name) => only(name).style.top)).toEqual([
    '1px',
    '2px',
    '3px',
  ]);
});

test('SegmentedControl styles', () => {
  render(
    <SegmentedControl
      options={[
        { label: 'A', value: 'a' },
        { label: 'B', value: 'b' },
      ]}
      styles={{ items: { top: 1, left: 1 }, active: { top: 2 } }}
    />,
  );
  const [a, b] = screen.getAllByRole('button').map(({ style }) => [style.top, style.left]);
  expect(a).toEqual(['2px', '1px']);
  expect(b).toEqual(['1px', '1px']);
});
