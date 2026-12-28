import { X } from 'lucide-react';
import { VisuallyHidden } from 'radix-ui';
import type { ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

function Modal(props: {
  title?: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  open?: boolean;
  onClose?: () => void;
  className?: string;
  showCloseButton?: boolean;
  titleClassName?: string;
  footerClassName?: string;
  descriptionClassName?: string;
  overlayClassName?: string;
  closeButtonClassName?: string;
  inPortal?: boolean;
}) {
  const {
    title,
    description,
    children,
    footer,
    open,
    onClose,
    className,
    titleClassName,
    footerClassName,
    descriptionClassName,
    overlayClassName,
    closeButtonClassName,
    showCloseButton = true,
    inPortal = false,
  } = props;
  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        if (!state) onClose?.();
      }}
    >
      <DialogContent
        inPortal={inPortal}
        className={cn(
          'undp-scrollbar max-w-(--breakpoint-xl) p-16',
          'data-[state=closed]:animate-out data-[state=open]:animate-in',
          'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
          'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          'data-[state=closed]:slide-out-to-top-[2%] data-[state=open]:slide-in-from-top-[2%]',
          className,
        )}
        overlayClassName={overlayClassName}
      >
        {showCloseButton && (
          <button
            type='button'
            aria-label='Close'
            onClick={() => {
              onClose?.();
            }}
            className={cn(
              'absolute top-6 right-6 rounded-full border border-stroke bg-surface p-2 ring-offset-background transition-opacity hover:bg-surface-hover disabled:pointer-events-none data-[state=open]:bg-surface data-[state=open]:text-content-primary',
              closeButtonClassName,
            )}
          >
            <X className='h-6 w-6' />
          </button>
        )}

        {!title && (
          <VisuallyHidden.Root>
            <DialogTitle>Dialog</DialogTitle>
          </VisuallyHidden.Root>
        )}

        {title || description ? (
          <DialogHeader>
            {title && <DialogTitle className={titleClassName}>{title}</DialogTitle>}
            {description && (
              <DialogDescription className={descriptionClassName}>{description}</DialogDescription>
            )}
          </DialogHeader>
        ) : null}

        {children}

        {footer && <DialogFooter className={footerClassName}>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}

export { Modal };
