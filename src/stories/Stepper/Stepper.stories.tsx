import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, P, Stepper } from '@/index';

const STEPS = [
  { title: 'Organization', text: 'Tell us about your organization.' },
  { title: 'Plan', text: 'Describe what you want to do.' },
  { title: 'Review', text: 'Check your answers and send the form.' },
];

const meta = {
  title: 'Components/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  args: {
    'aria-label': 'Grant application',
    currentStep: 2,
    steps: [
      { title: 'Organization', description: 'Name and address' },
      { title: 'Plan', description: 'Goals and costs' },
      { title: 'Review' },
    ],
  },
} satisfies Meta<typeof Stepper>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  // Tertiary text contrast is 3.19:1, below 4.5:1.
  parameters: { a11y: { test: 'todo' } },
};

/** Use buttons to go to the next step, because people can't click the steps themselves. */
export const WithButtons: Story = {
  render: function Render() {
    const [step, setStep] = useState(1);
    return (
      <div className='flex flex-col gap-8'>
        <Stepper aria-label='Grant application' steps={STEPS} currentStep={step} />
        <P marginBottom='none' role='status'>
          {STEPS[step - 1]?.text ?? 'Your application is sent.'}
        </P>
        <div className='flex gap-4'>
          <Button
            variant='outline'
            endIcon='none'
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
          >
            Back
          </Button>
          <Button disabled={step > STEPS.length} onClick={() => setStep(step + 1)}>
            {step < STEPS.length ? 'Next' : 'Send'}
          </Button>
        </div>
      </div>
    );
  },
};

/** Use one more than the number of steps to show that everything is finished. */
export const AllFinished: Story = {
  args: { currentStep: 4, steps: STEPS },
};
