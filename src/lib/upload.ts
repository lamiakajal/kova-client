'use client';

import { apiFetch } from './api-client';

export type UploadPurpose = 'listing' | 'avatar' | 'document' | 'category';

export interface UploadResult {
  url: string;
  publicId: string;
  format: string;
}

interface SignatureResponse {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  folder: string;
  type?: string;
  signature: string;
}

export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const DOCUMENT_TYPES = [...IMAGE_TYPES, 'application/pdf'];
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

export function validateFile(file: File, allowed: string[]): string | null {
  if (!allowed.includes(file.type)) return 'Unsupported file type';
  if (file.size > MAX_UPLOAD_BYTES) return 'File must be 5 MB or smaller';
  return null;
}

/** Uploads straight to Cloudinary using a signature issued by the Kova API. */
export async function uploadFile(
  file: File,
  purpose: UploadPurpose,
  onProgress?: (percent: number) => void,
): Promise<UploadResult> {
  const sign = await apiFetch<SignatureResponse>('/uploads/sign', {
    method: 'POST',
    body: { purpose },
  });

  const form = new FormData();
  form.append('file', file);
  form.append('api_key', sign.apiKey);
  form.append('timestamp', String(sign.timestamp));
  form.append('signature', sign.signature);
  form.append('folder', sign.folder);
  if (sign.type) form.append('type', sign.type);

  return new Promise<UploadResult>((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('POST', `https://api.cloudinary.com/v1_1/${sign.cloudName}/image/upload`);

    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () => {
      try {
        const body = JSON.parse(request.responseText);
        if (request.status >= 200 && request.status < 300) {
          resolve({ url: body.secure_url, publicId: body.public_id, format: body.format });
        } else {
          reject(new Error(body?.error?.message ?? 'Upload failed'));
        }
      } catch {
        reject(new Error('Upload failed'));
      }
    };
    request.onerror = () => reject(new Error('Network error during upload'));
    request.send(form);
  });
}
