import type { Metadata } from 'next';
import { LegalPage, type LegalSection } from '@/components/marketing/legal-page';
import { PageHero } from '@/components/marketing/page-hero';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The rules for buying and selling on Kova.',
};

const sections: LegalSection[] = [
  {
    id: 'agreement',
    title: 'Agreement to these terms',
    body: [
      'By creating an account or using Kova you agree to these Terms of Service. If you do not agree, please do not use the marketplace.',
      'You must be old enough to form a binding contract where you live, and you are responsible for keeping your account details secure.',
    ],
  },
  {
    id: 'accounts',
    title: 'Accounts and roles',
    body: [
      'Kova has buyers, sellers and administrators. Anyone can register as a buyer. Selling requires an application that an administrator reviews, and we may approve, reject or later suspend a seller account at our discretion.',
      'You agree to provide accurate information, including any identity or business document you submit. Documents are stored privately and only used to verify your account.',
    ],
  },
  {
    id: 'listings',
    title: 'Listings',
    body: [
      'Sellers must describe items honestly, including their condition, and only list goods they own and are allowed to sell. Prohibited items include anything illegal, counterfeit, stolen or unsafe.',
      'Every new or edited listing is reviewed before it appears on the marketplace. We may reject, hide or remove a listing that breaks these terms, and we may feature listings at our discretion.',
    ],
  },
  {
    id: 'orders',
    title: 'Orders and payments',
    body: [
      'Payments are processed by Stripe. Prices are shown in US dollars and the amount you pay is confirmed on our servers at checkout. An order is confirmed only after the payment has been verified.',
      'After an order is paid the seller ships the item and you confirm delivery once it arrives. If an item is no longer available when your payment completes, the payment is refunded automatically.',
    ],
  },
  {
    id: 'refunds',
    title: 'Refunds and disputes',
    body: [
      'If an item is not as described, contact us through the contact page. Refunds are issued by our administrators to the original payment method and may take several business days to appear.',
      'We may refuse or reverse a transaction that we reasonably believe is fraudulent or breaks these terms.',
    ],
  },
  {
    id: 'reviews',
    title: 'Reviews',
    body: [
      'Only buyers with a delivered order can review it, once per order. Reviews must be honest and respectful. We may remove reviews that are abusive, misleading or fraudulent.',
    ],
  },
  {
    id: 'conduct',
    title: 'Acceptable use',
    body: [
      'Do not misuse the platform: no harassment, no attempts to bypass payments, no scraping or automated abuse, and no interference with the security of the service.',
      'We may suspend or ban accounts that break these rules. A banned seller’s listings are hidden from the marketplace.',
    ],
  },
  {
    id: 'ai',
    title: 'Kova Concierge',
    body: [
      'The Concierge is an AI assistant that helps you find listings and understand how Kova works. It can make mistakes, so please check the details on the listing before you buy. It does not create legal, financial or professional advice.',
    ],
  },
  {
    id: 'liability',
    title: 'Liability',
    body: [
      'Kova provides a platform that connects buyers and sellers. To the extent the law allows, we are not responsible for the condition of items sold by third parties or for losses that arise from the use of the service.',
      'Nothing in these terms limits any rights you have that cannot be limited by law.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes and contact',
    body: [
      'We may update these terms from time to time. Continued use of Kova after a change means you accept the updated terms.',
      `Questions about these terms can be sent to ${siteConfig.contact.email}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="The simple rules that keep Kova fair for buyers and sellers."
      />
      <LegalPage sections={sections} updated="December 2026" />
    </>
  );
}
