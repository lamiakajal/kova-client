export const siteConfig = {
  name: 'Kova',
  tagline: 'Pre-owned, perfectly placed.',
  description:
    'Kova is a global marketplace for pre-owned goods, with verified sellers, moderated listings and secure payments.',
  url: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
  contact: {
    email: 'hello@kova.market',
    phone: '+1 (555) 014-2290',
    location: 'Remote-first, serving buyers and sellers worldwide',
  },
  social: {
    x: 'https://x.com',
    github: 'https://github.com/lamiakajal',
    linkedin: 'https://www.linkedin.com',
    instagram: 'https://www.instagram.com',
  },
} as const;

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'Browse Listings', href: '/listings' },
  { label: 'Categories', href: '/categories' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const footerNav = {
  explore: [
    { label: 'Browse Listings', href: '/listings' },
    { label: 'Categories', href: '/categories' },
    { label: 'Become a Seller', href: '/become-seller' },
    { label: 'How it works', href: '/#how-it-works' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
  ],
} as const;
