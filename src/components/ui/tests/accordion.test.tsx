import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../accordion';

test('AccordionContent applies className once, on the element that holds the children', () => {
  render(
    <Accordion type='single' value='a' variant='tertiary'>
      <AccordionItem value='a'>
        <AccordionTrigger>Question</AccordionTrigger>
        <AccordionContent className='px-8'>
          <p>Answer</p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>,
  );
  const region = screen.getByRole('region', { name: 'Question' });
  expect(screen.getByText('Answer').parentElement).toBe(region);
  expect(region.classList.contains('px-8')).toBe(true);
  expect(region.classList.contains('px-3.5')).toBe(false);
});

// Checked by tsc: an unused @ts-expect-error is a type error.
test('AccordionTrigger does not accept asChild, because it adds its own arrow', () => {
  // @ts-expect-error asChild needs exactly one element inside
  expect(<AccordionTrigger asChild />).toBeTruthy();
});
