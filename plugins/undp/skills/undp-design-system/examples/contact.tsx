import { useMutation } from '@tanstack/react-query';
import { Button } from '@undp/design-system-react/Button';
import { ErrorState } from '@undp/design-system-react/ErrorState';
import { Input } from '@undp/design-system-react/Input';
import { Label } from '@undp/design-system-react/Label';
import { PageSection } from '@undp/design-system-react/PageSection';
import { Spacer } from '@undp/design-system-react/Spacer';
import { Textarea } from '@undp/design-system-react/Textarea';
import { H1, H2, P } from '@undp/design-system-react/Typography';
import { type FormEvent, useState } from 'react';
import { PageBreadcrumb } from './page-breadcrumb';

interface ErrorsType {
  email?: string;
  message?: string;
}

async function sendMessage(values: FormData) {
  const response = await fetch('/api/contact', { method: 'POST', body: values });
  if (!response.ok) throw new Error('Could not send the message');
}

function getErrors(values: FormData): ErrorsType {
  const errors: ErrorsType = {};
  if (!/^\S+@\S+\.\S+$/.test(String(values.get('email')).trim())) {
    errors.email = 'Enter an email address, such as name@example.org.';
  }
  if (!String(values.get('message')).trim()) errors.message = 'Write your message.';
  return errors;
}

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <P id={id} size='sm' marginBottom='none' className='mt-2 text-error'>
      {text}
    </P>
  );
}

function ContactForm() {
  const [errors, setErrors] = useState<ErrorsType>({});
  const { mutate, isPending, isError, isSuccess } = useMutation({ mutationFn: sendMessage });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const newErrors = getErrors(values);
    setErrors(newErrors);
    const [firstField] = Object.keys(newErrors);
    if (firstField) form.querySelector<HTMLElement>(`[name='${firstField}']`)?.focus();
    else mutate(values);
  }

  if (isSuccess) {
    return (
      <div ref={(element) => element?.focus()} tabIndex={-1} className='outline-none'>
        <H2>Thank you</H2>
        <P marginBottom='none'>We have your message. [When and how you will answer.]</P>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className='flex max-w-3xl flex-col gap-6'>
      <div>
        <Label htmlFor='name'>Name (optional)</Label>
        <Input id='name' name='name' autoComplete='name' />
      </div>
      <div>
        <Label htmlFor='email'>Email address</Label>
        <Input
          id='email'
          name='email'
          type='email'
          autoComplete='email'
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email && 'email-error'}
          className={errors.email && 'border-error'}
        />
        <FieldError id='email-error' text={errors.email} />
      </div>
      <div>
        <Label htmlFor='message'>Message</Label>
        <Textarea
          id='message'
          name='message'
          rows={6}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message && 'message-error'}
          className={errors.message && 'border-error'}
        />
        <FieldError id='message-error' text={errors.message} />
      </div>
      {isError && (
        <ErrorState description='We could not send your message. It is still here, so you can try again.' />
      )}
      <div>
        <Button type='submit' aria-disabled={isPending}>
          {isPending ? 'Sending' : 'Send message'}
        </Button>
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <PageSection>
      <PageBreadcrumb page='Contact' />
      <Spacer size='2xl' />
      <H1 size='sm'>Contact us</H1>
      <P className='max-w-3xl'>[What people can ask, and what you do with their data.]</P>
      <Spacer size='2xl' />
      <ContactForm />
    </PageSection>
  );
}
