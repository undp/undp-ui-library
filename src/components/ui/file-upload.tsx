import { Trash2, Upload } from 'lucide-react';
import type React from 'react';
import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Badge } from './badge';
import { Label } from './label';
import { P } from './typography';

type FileUploadPropsType = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  'value' | 'defaultValue'
> & {
  /** Runs with all chosen files, each time people add or remove one. */
  onValueChange?: (files: File[]) => void;
  /** Files that are in the list at the start, if the component can keep its own state. */
  defaultFiles?: File[];
  /** Files that are in the list now. Use it with `onValueChange` if you keep the state yourself, for example to refuse files that are too large. */
  value?: File[];
  /** Name of the remove button of a file for screen readers. Use it to translate the text. */
  removeButtonLabel?: (fileName: string) => string;
};

const syncInputFiles = (input: HTMLInputElement | null, files: File[]) => {
  if (!input) return;
  if (typeof DataTransfer === 'undefined') {
    input.value = '';
    return;
  }
  const dataTransfer = new DataTransfer();
  for (const file of files) dataTransfer.items.add(file);
  input.files = dataTransfer.files;
};

/**
 * Lets people choose files from their device, and shows the files with a button to remove them.
 *
 * To show a file that people can open or download, use `Attachment`.
 *
 * It doesn't send the files: do that in `onValueChange`, or put it in a form and set a `name`. Set `multiple` for more than one file, and `accept` for the types of file people can choose. Use `children` to replace the grey area. Its text is the name of the field for screen readers.
 */
function FileUpload({
  onValueChange,
  children,
  defaultFiles,
  value,
  removeButtonLabel = (fileName) => `Remove ${fileName}`,
  ...props
}: FileUploadPropsType) {
  const generatedId = useId();
  const idForHtml = props.id || generatedId;
  const inputRef = useRef<HTMLInputElement>(null);

  const [internalFiles, setInternalFiles] = useState<File[]>(defaultFiles || []);
  const isControlled = value !== undefined;
  const files = isControlled ? value : internalFiles;

  useEffect(() => syncInputFiles(inputRef.current, files), [files]);

  const updateFiles = (nextFiles: File[]) => {
    if (!isControlled) setInternalFiles(nextFiles);
    syncInputFiles(inputRef.current, isControlled ? files : nextFiles);
    onValueChange?.(nextFiles);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) return;
    const attachedFiles = Array.from(event.target.files);
    updateFiles(props.multiple ? [...files, ...attachedFiles] : attachedFiles);
  };

  // By default a label also focuses its input, which makes the page jump to the visually hidden input.
  const handleLabelClick = (event: React.MouseEvent<HTMLLabelElement>) => {
    const isInteractive = (event.target as Element).closest('a, button, input, select, textarea');
    if (event.defaultPrevented || isInteractive) return;
    event.preventDefault();
    inputRef.current?.click();
  };

  const handleRemoveFile = (file: File) =>
    updateFiles(files.filter((attachedFile) => attachedFile !== file));

  return (
    <>
      <div
        className={cn('relative mb-2.5 flex w-full flex-col items-center gap-4', props.className)}
      >
        <input
          {...props}
          ref={inputRef}
          id={idForHtml}
          type='file'
          className='peer sr-only'
          onChange={handleFileChange}
        />

        {/** biome-ignore lint/a11y/useKeyWithClickEvents: the input handles the keyboard */}
        <label
          htmlFor={idForHtml}
          onClick={handleLabelClick}
          className='flex w-full peer-focus-visible:ring-2 peer-focus-visible:ring-offset-1 peer-focus-visible:ring-offset-ring'
        >
          {children || (
            <div className='flex w-full cursor-pointer flex-col items-center gap-2 rounded-base bg-surface px-4 py-6 text-content-primary hover:bg-surface-hover'>
              <Upload className='h-7 w-7' strokeWidth={1} />
              <P className='text-content-primary' size='sm' marginBottom='none'>
                Click on this area to upload
              </P>
            </div>
          )}
        </label>
      </div>
      {files.length > 0 ? (
        <>
          <Label>File(s) uploaded</Label>
          <div className='mt-1 flex w-full flex-wrap justify-start gap-2.5'>
            {files?.map((file) => (
              <Badge
                key={`${file.name}-${file.lastModified}`}
                color='surface'
                variant='primary'
                className={cn(
                  'flex max-w-full gap-4 border border-stroke bg-surface pr-4 pl-4',
                  props.disabled ? 'opacity-50' : '',
                )}
              >
                <span className='truncate text-base text-content-primary'>{file.name}</span>
                <Button
                  variant='icon'
                  padding='none'
                  aria-label={removeButtonLabel(file.name)}
                  disabled={props.disabled}
                  onClick={() => handleRemoveFile(file)}
                  className='bg-transparent'
                >
                  <Trash2 className='h-4 w-4 stroke-error' />
                </Button>
              </Badge>
            ))}
          </div>
        </>
      ) : null}
    </>
  );
}

export { FileUpload };
