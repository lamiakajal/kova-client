import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/marketing/legal-page';
import { PageHero } from '@/components/marketing/page-hero';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Kova collects, uses and protects your information.',
};

const sections: LegalSection[] = [
  {
    id: 'overview',
    title: 'Overview',
    body: [
      'This policy explains what information Kova collects, why we collect it and the choices you have. We only collect what we need to run the marketplace.',
    ],
  },
  {
    id: 'collect',
    title: 'Information we collect',
    body: [
      'Account details: your name, email address, password (stored as a secure hash), profile photo, phone number and address if you add them.',
      'Seller details: business name and description, and the identity or business document you upload when you apply to sell.',
      'Activity: listings, orders, shipping addresses, reviews, wishlist, notifications and messages you send us through the contact form or the Concierge.',
      'Technical data: a session cookie that keeps you signed in, and basic logs needed to keep the service secure.',
    ],
  },
  {
    id: 'use',
    title: 'How we use it',
    body: [
      'To create and secure your account, show listings, process orders, send notifications about your orders and applications, prevent fraud, and improve the service.',
      'We do not sell your personal information.',
    ],
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    body: [
      'Stripe processes payments. Card details are entered on Stripe’s secure page and never reach our servers.',
      'Cloudinary stores the images you upload. Identity documents are stored as private files that only administrators can open through short-lived links.',
      'MongoDB Atlas hosts our database. Google processes the messages you send to Kova Concierge so it can answer; the assistant only sees public listing information and your chat messages, never your account details.',
      'Buyers and sellers see what is needed to complete an order, such as the shipping address and the other party’s name. Public reviews show only your first name and last initial.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies',
    body: [
      'We use a strictly necessary cookie to keep you signed in and a preference to remember your light or dark theme. We do not use advertising cookies.',
    ],
  },
  {
    id: 'retention',
    title: 'Retention',
    body: [
      'We keep account and order records for as long as your account is active and as needed for accounting, fraud prevention and legal obligations. Listings you delete may be archived so past order history stays accurate.',
    ],
  },
  {
    id: 'rights',
    title: 'Your choices and rights',
    body: [
      'You can update your profile in your dashboard at any time. Depending on where you live you may also have the right to access, correct, export or delete your personal data. Contact us and we will help.',
    ],
  },
  {
    id: 'security',
    title: 'Security',
    body: [
      'We use encrypted connections, hashed passwords, role-based access control and server-side verification of payments. No system is perfectly secure, so please use a strong, unique password.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    body: [`For privacy questions or requests, email ${siteConfig.contact.email}.`],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="What we collect, why we collect it and how we keep it safe."
      />
      <LegalPage sections={sections} updated="December 2026" />
    </>
  );
}
