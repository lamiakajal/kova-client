'use client';

import { ImagePlus, Loader2, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { notify } from '@/lib/notify';
import { IMAGE_TYPES, uploadFile, validateFile, type UploadPurpose } from '@/lib/upload';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  value: string[];
  onChange: (urls: string[]) => void;
  max?: number;
  disabled?: boolean;
  purpose?: UploadPurpose;
}

/** Uploads listing photos straight to Cloudinary and keeps their URLs in the form. */
export function ImageUploader({
  value,
  onChange,
  max = 6,
  disabled,
  purpose = 'listing',
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState<Record<string, number>>({});

  async function handleFiles(files: FileList | null) {
    if (!files) return;
    const room = max - value.length - Object.keys(uploading).length;
    const selected = Array.from(files).slice(0, Math.max(room, 0));

    if (files.length > selected.length) {
      notify.warning(`You can add up to ${max} images`);
    }

    const uploaded: string[] = [];
    await Promise.all(
      selected.map(async (file) => {
        const problem = validateFile(file, IMAGE_TYPES);
        if (problem) {
          notify.error(`${file.name}: ${problem}`);
          return;
        }

        const key = `${file.name}-${file.size}-${file.lastModified}`;
        setUploading((current) => ({ ...current, [key]: 0 }));
        try {
          const result = await uploadFile(file, purpose, (percent) =>
            setUploading((current) => ({ ...current, [key]: percent })),
          );
          uploaded.push(result.url);
        } catch (error) {
          notify.error(`Could not upload ${file.name}`, {
            description: error instanceof Error ? error.message : undefined,
          });
        } finally {
          setUploading((current) => {
            const next = { ...current };
            delete next[key];
            return next;
          });
        }
      }),
    );

    if (uploaded.length > 0) onChange([...value, ...uploaded]);
    if (inputRef.current) inputRef.current.value = '';
  }

  const pending = Object.values(uploading);
  const canAdd = value.length + pending.length < max && !disabled;

  return (
    <div>
      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {value.map((url, index) => (
          <li
            key={url}
            className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-subtle"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt={`Uploaded image ${index + 1}`} className="size-full object-cover" />
            {index === 0 && (
              <span className="absolute bottom-1.5 left-1.5 rounded-full bg-surface px-2 py-0.5 text-[10px] font-medium text-ink">
                Cover
              </span>
            )}
            <button
              type="button"
              onClick={() => onChange(value.filter((item) => item !== url))}
              aria-label={`Remove image ${index + 1}`}
              disabled={disabled}
              className="absolute top-1.5 right-1.5 inline-flex size-6 items-center justify-center rounded-full bg-surface text-ink opacity-100 shadow transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
            >
              <X className="size-3.5" />
            </button>
          </li>
        ))}

        {pending.map((percent, index) => (
          <li
            key={`pending-${index}`}
            className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-line bg-subtle text-xs text-muted"
          >
            <Loader2 className="size-5 animate-spin" />
            {percent}%
          </li>
        ))}

        {canAdd && (
          <li>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className={cn(
                'flex aspect-square w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-line text-xs text-muted transition-colors hover:border-ink hover:text-ink',
              )}
            >
              <ImagePlus className="size-5" />
              Add
            </button>
          </li>
        )}
      </ul>

      <input
        ref={inputRef}
        type="file"
        accept={IMAGE_TYPES.join(',')}
        multiple
        className="sr-only"
        tabIndex={-1}
        onChange={(event) => void handleFiles(event.target.files)}
      />
      <p className="mt-2 text-xs text-muted">
        JPG, PNG or WebP, up to 5 MB each. The first image is the cover.
      </p>
    </div>
  );
}
