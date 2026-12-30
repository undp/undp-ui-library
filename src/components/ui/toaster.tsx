import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast';
import { useToast } from '@/hooks/use-toast';

/**
 * Shows short messages in the corner of the page, such as "Report saved".
 *
 * For a message that people must read or answer, use `Modal`.
 *
 * Put it once in your app. Then call `toast({ title, description, variant })` anywhere to show a message. There is one message at a time: a new one replaces the one before it. A message disappears after 5 seconds, unless you set another `duration` in milliseconds.
 */
function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(({ id, title, description, action, ...props }) => {
        return (
          <Toast {...props} key={id}>
            <div className='grid gap-1'>
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && <ToastDescription>{description}</ToastDescription>}
            </div>
            {action}
            <ToastClose aria-label='Close toast' />
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}

export { ToastAction, Toaster };
