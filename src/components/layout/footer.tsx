import Link from 'next/link';
import { Logo } from '@/components/brand/logo';
import { GithubIcon, InstagramIcon, LinkedinIcon, XIcon } from '@/components/brand/social-icons';
import { Container } from '@/components/ui/container';
import { footerNav, siteConfig } from '@/config/site';
import { Mail, MapPin, Phone } from 'lucide-react';
import { NewsletterForm } from './newsletter-form';

const socials = [
  { label: 'X', href: siteConfig.social.x, icon: XIcon },
  { label: 'GitHub', href: siteConfig.social.github, icon: GithubIcon },
  { label: 'LinkedIn', href: siteConfig.social.linkedin, icon: LinkedinIcon },
  { label: 'Instagram', href: siteConfig.social.instagram, icon: InstagramIcon },
];

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-muted transition-colors hover:text-ink">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-wash print:hidden">
      <Container className="py-14 lg:py-16">
        <div className="flex flex-col gap-8 border-b border-line pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <h2 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
              Stay close to what is new.
            </h2>
            <p className="mt-3 text-sm text-muted">
              Fresh arrivals, seller spotlights and marketplace news, delivered occasionally.
            </p>
          </div>
          <NewsletterForm />
        </div>

        <div className="grid gap-12 pt-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div className="max-w-xs">
            <Link href="/" aria-label="Kova home" className="inline-block">
              <Logo trigger="view" loop />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">{siteConfig.description}</p>
            <ul className="mt-6 flex items-center gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:bg-subtle hover:text-ink"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <FooterLinks title="Explore" links={footerNav.explore} />
          <FooterLinks title="Company" links={footerNav.company} />

          <div>
            <h3 className="text-sm font-semibold text-ink">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 size-4 shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-ink"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                <span>{siteConfig.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Kova. All rights reserved.</p>
          <p>{siteConfig.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
