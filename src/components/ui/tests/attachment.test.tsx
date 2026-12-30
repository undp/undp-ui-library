import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, type ElementType } from 'react';
import { expect, test, vi } from 'vitest';
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from '../attachment';

test('is done by default, and passes state and orientation to its parts', () => {
  const { rerender } = render(<Attachment>File</Attachment>);
  const { dataset, classList } = screen.getByText('File');
  expect(dataset.state).toBe('done');
  expect(classList.contains('flex-col')).toBe(false);
  rerender(
    <Attachment state='uploading' orientation='vertical'>
      File
    </Attachment>,
  );
  expect([dataset.state, dataset.orientation]).toEqual(['uploading', 'vertical']);
  expect(classList.contains('flex-col')).toBe(true);
});

test('its buttons work and do not submit a form', async () => {
  const onOpen = vi.fn();
  const onRemove = vi.fn();
  const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
  render(
    <form onSubmit={onSubmit}>
      <AttachmentTrigger aria-label='Open report' onClick={onOpen} />
      <AttachmentAction type='button' aria-label='Remove report' onClick={onRemove} />
    </form>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Open report' }));
  await userEvent.click(screen.getByRole('button', { name: 'Remove report' }));
  expect([onOpen.mock.calls.length, onRemove.mock.calls.length]).toEqual([1, 1]);
  expect(onSubmit).not.toHaveBeenCalled();
});

test('with asChild, the trigger is the link inside it', () => {
  render(
    <AttachmentTrigger asChild className='my-trigger'>
      <a href='/report.pdf'>Report</a>
    </AttachmentTrigger>,
  );
  const link = screen.getByRole('link', { name: 'Report' });
  expect(link.classList.contains('my-trigger')).toBe(true);
  expect(link.hasAttribute('type')).toBe(false);
  expect(screen.queryByRole('button')).toBeNull();
});

const parts: [string, ElementType, string][] = [
  ['Attachment', Attachment, 'DIV'],
  ['AttachmentMedia', AttachmentMedia, 'DIV'],
  ['AttachmentContent', AttachmentContent, 'DIV'],
  ['AttachmentTitle', AttachmentTitle, 'SPAN'],
  ['AttachmentDescription', AttachmentDescription, 'SPAN'],
  ['AttachmentActions', AttachmentActions, 'DIV'],
  ['AttachmentAction', AttachmentAction, 'BUTTON'],
  ['AttachmentTrigger', AttachmentTrigger, 'BUTTON'],
  ['AttachmentGroup', AttachmentGroup, 'DIV'],
];

test.each(parts)('%s: className, ref and other props go to its element', (_name, Part, tag) => {
  const ref = createRef<HTMLElement>();
  render(
    <Part ref={ref} className='my-part' data-test='yes'>
      Text
    </Part>,
  );
  const element = screen.getByText('Text');
  expect(ref.current).toBe(element);
  expect(element.tagName).toBe(tag);
  expect(element.classList.contains('my-part')).toBe(true);
  expect(element.dataset.test).toBe('yes');
});
