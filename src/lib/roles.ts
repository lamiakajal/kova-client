export type Role = 'admin' | 'user' | 'seller';
export type SellerStatus = 'pending' | 'approved' | 'rejected';

export function dashboardPathFor(role: string | null | undefined): string {
  switch (role) {
    case 'admin':
      return '/dashboard/admin';
    case 'seller':
      return '/dashboard/seller';
    default:
      return '/dashboard/user';
  }
}

export interface MenuLink {
  label: string;
  href: string;
}

/** Links shown in the account menu for each role. */
export function accountMenuLinks(role: string | null | undefined): MenuLink[] {
  const home = dashboardPathFor(role);
  const links: MenuLink[] = [{ label: 'Dashboard', href: home }];

  if (role === 'seller') {
    links.push(
      { label: 'My Listings', href: '/dashboard/seller/listings' },
      { label: 'My Orders', href: '/dashboard/seller/purchases' },
    );
  } else if (role !== 'admin') {
    links.push({ label: 'My Orders', href: '/dashboard/user/orders' });
  }

  if (role !== 'admin') links.push({ label: 'Wishlist', href: '/wishlist' });
  links.push({ label: 'Profile Settings', href: `${home}/profile` });
  return links;
}
