'use client';

import { FileCheck2, Loader2, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { notify } from '@/lib/notify';
import { DOCUMENT_TYPES, uploadFile, validateFile, type UploadResult } from '@/lib/upload';

interface DocumentUploaderProps {
  value: UploadResult | null;
  onChange: (value: UploadResult | null) => void;
  disabled?: boolean;
}

/** Uploads a private identity or business document. Only administrators can view it later. */
export function DocumentUploader({ value, onChange, disabled }: DocumentUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    const problem = validateFile(file, DOCUMENT_TYPES);
    if (problem) {
      notify.error(problem);
      return;
    }

    setProgress(0);
    try {
      onChange(await uploadFile(file, 'document', setProgress));
    } catch (error) {
      notify.error('Could not upload the document', {
        description: error instanceof Error ? error.message : undefined,
      });
    } finally {
      setProgress(null);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  return (
    <div>
      <button
        type="button"
        disabled={disabled || progress !== null}
        onClick={() => inputRef.current?.click()}
        className="flex w-full items-center gap-4 rounded-xl border border-dashed border-line p-4 text-left transition-colors hover:border-ink disabled:opacity-60"
      >
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-subtle text-ink">
          {progress !== null ? (
            <Loader2 className="size-5 animate-spin" />
          ) : value ? (
            <FileCheck2 className="size-5 text-success" />
          ) : (
            <Upload className="size-5" />
          )}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-medium text-ink">
            {progress !== null
              ? `Uploading ${progress}%`
              : value
                ? 'Document uploaded. Click to replace'
                : 'Upload a government ID or business document'}
          </span>
          <span className="block text-xs text-muted">JPG, PNG, WebP or PDF, up to 5 MB</span>
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={DOCUMENT_TYPES.join(',')}
        className="sr-only"
        tabIndex={-1}
        onChange={(event) => void handleFile(event.target.files?.[0])}
      />
    </div>
  );
}
