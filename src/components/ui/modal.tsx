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

/**
 * Shows content on top of the page, and blocks the page until people close it.
 *
 * For content that slides in from the side, use `Drawer`. For something small next to the element people clicked, use `Popover`. For a short hint, use `Tooltip`.
 *
 * It has no trigger of its own: keep the open state yourself, and set `open` to `false` in `onClose`. Always give it a `title`, because screen readers use it as the name.
 */
function Modal(props: {
  /** Heading at the top, and the name that screen readers read out. Without it, they only hear "Dialog". */
  title?: string;
  /** Short text under the title. Screen readers read it out when the modal opens. */
  description?: string;
  /** Content between the description and the footer. */
  children?: ReactNode;
  /** Content at the bottom, such as the buttons to save or cancel. */
  footer?: ReactNode;
  /** Shows the modal. It only opens and closes with this prop. */
  open?: boolean;
  /** Called when people click the close button or outside the modal, or press Escape. Set `open` to `false` here. */
  onClose?: () => void;
  /** Classes for the modal itself, for example to change its width. */
  className?: string;
  /**
   * Shows the round close button in the corner. If you hide it, add another way to close the modal.
   * @default true
   */
  showCloseButton?: boolean;
  /** Classes for the parts: `title`, `description` and `footer`, `overlay` for the layer behind the modal, and `closeButton` for the round button in the corner. */
  classNames?: {
    title?: string;
    description?: string;
    footer?: string;
    overlay?: string;
    closeButton?: string;
  };
  /**
   * Adds the modal at the end of the page. With `false`, it stays where you put it in the page.
   * @default true
   */
  isInPortal?: boolean;
}) {
  const {
    title,
    description,
    children,
    footer,
    open,
    onClose,
    className,
    classNames,
    showCloseButton = true,
    isInPortal = true,
  } = props;
  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose?.();
      }}
    >
      <DialogContent
        isInPortal={isInPortal}
        className={cn(
          'undp-scrollbar max-w-(--breakpoint-xl) p-16',
          'data-[state=closed]:animate-out data-[state=open]:animate-in',
          'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0',
          'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95',
          'data-[state=closed]:slide-out-to-top-[2%] data-[state=open]:slide-in-from-top-[2%]',
          className,
        )}
        classNames={{ overlay: classNames?.overlay }}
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
              classNames?.closeButton,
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
            {title && <DialogTitle className={classNames?.title}>{title}</DialogTitle>}
            {description && (
              <DialogDescription className={classNames?.description}>
                {description}
              </DialogDescription>
            )}
          </DialogHeader>
        ) : null}

        {children}

        {footer && <DialogFooter className={classNames?.footer}>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}

export { Modal };
