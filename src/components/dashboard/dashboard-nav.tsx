'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { dashboardLinks, type DashboardLink } from '@/config/dashboard-nav';
import { cn } from '@/lib/utils';

function isActive(pathname: string, href: string, links: DashboardLink[]) {
  if (pathname === href) return true;
  // A parent link stays active for nested routes unless a sibling link matches them better.
  const betterMatch = links.some(
    (link) => link.href !== href && link.href.startsWith(href) && pathname.startsWith(link.href),
  );
  return pathname.startsWith(`${href}/`) && !betterMatch;
}

export function DashboardNav({
  role,
  sellerStatus,
}: {
  role: string;
  sellerStatus?: string | null;
}) {
  const pathname = usePathname();
  // Built here because icon components cannot cross the server/client boundary.
  const links = dashboardLinks(role, sellerStatus);

  return (
    <nav aria-label="Dashboard">
      <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
        {links.map((link) => {
          const active = isActive(pathname, link.href, links);
          return (
            <li key={link.href} className="shrink-0">
              <Link
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex h-10 items-center gap-2.5 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors lg:rounded-xl',
                  active
                    ? 'bg-primary text-primary-fg'
                    : 'text-muted hover:bg-subtle hover:text-ink',
                )}
              >
                <link.icon className="size-4" />
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
