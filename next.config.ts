import { existsSync } from 'node:fs';
import path from 'node:path';
import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

// Newer Next.js templates wire Tailwind through a Turbopack loader instead of PostCSS.
// Keep that loader unless the project ships its own PostCSS configuration.
const usesPostcss = ['mjs', 'js', 'cjs', 'ts'].some((extension) =>
  existsSync(path.join(process.cwd(), `postcss.config.${extension}`)),
);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'res.cloudinary.com' }],
  },
  turbopack: usesPostcss
    ? undefined
    : {
        rules: {
          '*.css': {
            loaders: ['@tailwindcss/turbopack'],
            as: '*.css',
          },
        },
      },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
