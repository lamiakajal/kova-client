import {
  ClipboardCheck,
  LayoutDashboard,
  PackagePlus,
  Store,
  UserCog,
  UserPlus,
  type LucideIcon,
} from 'lucide-react';

export interface DashboardLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

/** Sidebar links for each role. Pending sellers only see what they can use. */
export function dashboardLinks(role: string, sellerStatus?: string | null): DashboardLink[] {
  if (role === 'admin') {
    return [
      { label: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
      { label: 'Sellers', href: '/dashboard/admin/sellers', icon: UserPlus },
      { label: 'Listings', href: '/dashboard/admin/listings', icon: ClipboardCheck },
      { label: 'Profile', href: '/dashboard/admin/profile', icon: UserCog },
    ];
  }

  if (role === 'seller') {
    const approved = sellerStatus === 'approved';
    return [
      { label: 'Overview', href: '/dashboard/seller', icon: LayoutDashboard },
      ...(approved
        ? [
            { label: 'My Listings', href: '/dashboard/seller/listings', icon: Store },
            {
              label: 'Create Listing',
              href: '/dashboard/seller/listings/create',
              icon: PackagePlus,
            },
          ]
        : [{ label: 'Reapply', href: '/dashboard/user/become-seller', icon: UserPlus }]),
      { label: 'Profile', href: '/dashboard/seller/profile', icon: UserCog },
    ];
  }

  return [
    { label: 'Overview', href: '/dashboard/user', icon: LayoutDashboard },
    { label: 'Become a Seller', href: '/dashboard/user/become-seller', icon: UserPlus },
    { label: 'Profile', href: '/dashboard/user/profile', icon: UserCog },
  ];
}
