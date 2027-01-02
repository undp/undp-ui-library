import { CheckIcon } from 'lucide-react';
import type React from 'react';

import { cn } from '@/lib/utils';

/**
 * Shows the steps of a long task, such as an application form, and where people are in it.
 *
 * People can't click the steps: to let them switch between parts, use `Tabs`.
 *
 * Give it an `aria-label` that says what the steps are for. The steps are always in one row, so keep the titles short.
 */
function Stepper({
  className,
  steps,
  currentStep = 0,
  classNames,
  ...props
}: React.HTMLAttributes<HTMLOListElement> & {
  /** Classes for the list. */
  className?: string;
  /** Classes for each step: `finished` for the steps before the current one, `active` for the current step and `unfinished` for the steps after it. */
  classNames?: {
    unfinished?: string;
    finished?: string;
    active?: string;
  };
  /** The steps in the right order. Every `title` must be different. The `description` is a short text under the title. */
  steps: {
    title: string;
    description?: string;
  }[];
  /** Number of the step where people are. The first step is 1. With 0, no step has started. With one more than the number of steps, all steps are finished. */
  currentStep?: number;
}) {
  return (
    <ol
      {...props}
      className={cn(
        'flex w-full list-none items-center justify-between gap-3 text-center text-base text-content-primary',
        className,
      )}
    >
      {steps.map((step, stepIndex) => (
        <li
          key={step.title}
          aria-current={stepIndex + 1 === currentStep ? 'step' : undefined}
          className={cn(
            'flex grow items-center',
            stepIndex === steps.length - 1 ? 'grow-0' : 'grow',
            stepIndex + 1 < currentStep
              ? classNames?.finished
              : stepIndex + 1 === currentStep
                ? classNames?.active
                : classNames?.unfinished,
          )}
        >
          <div className='flex grow items-center gap-3'>
            <div
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                stepIndex + 1 < currentStep
                  ? 'bg-info'
                  : stepIndex + 1 === currentStep
                    ? 'bg-foreground-soft'
                    : 'bg-surface',
              )}
            >
              {stepIndex + 1 < currentStep ? (
                <>
                  <div className='sr-only'>Completed step {stepIndex + 1}</div>
                  <CheckIcon className='h-4 w-4 shrink-0 stroke-background' />
                </>
              ) : (
                <div
                  className={
                    stepIndex + 1 === currentStep
                      ? 'text-content-reverse text-sm'
                      : 'text-content-primary text-sm'
                  }
                >
                  {stepIndex + 1}
                </div>
              )}
            </div>
            <div className='flex shrink-0 flex-col'>
              <div
                className={cn(
                  'text-left font-normal text-base rtl:text-right',
                  stepIndex + 1 < currentStep ? 'text-info' : 'text-content-primary',
                )}
              >
                {step.title}
              </div>
              {step.description ? (
                <div className={cn('text-left text-content-tertiary text-sm rtl:text-right')}>
                  {step.description}
                </div>
              ) : null}
            </div>
            {stepIndex === steps.length - 1 ? null : (
              <div className='h-px w-full grow bg-surface' />
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export { Stepper };
