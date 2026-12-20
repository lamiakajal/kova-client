import {
  ClipboardCheck,
  CreditCard,
  Heart,
  Inbox,
  Layers,
  Users,
  LayoutDashboard,
  PackagePlus,
  Star,
  Receipt,
  ShoppingBag,
  Truck,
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
      { label: 'Users', href: '/dashboard/admin/users', icon: Users },
      { label: 'Sellers', href: '/dashboard/admin/sellers', icon: UserPlus },
      { label: 'Listings', href: '/dashboard/admin/listings', icon: ClipboardCheck },
      { label: 'Categories', href: '/dashboard/admin/categories', icon: Layers },
      { label: 'Orders', href: '/dashboard/admin/orders', icon: Receipt },
      { label: 'Transactions', href: '/dashboard/admin/transactions', icon: CreditCard },
      { label: 'Reviews', href: '/dashboard/admin/reviews', icon: Star },
      { label: 'Messages', href: '/dashboard/admin/messages', icon: Inbox },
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
            { label: 'My Sales', href: '/dashboard/seller/sales', icon: Truck },
            { label: 'Payments', href: '/dashboard/seller/payments', icon: CreditCard },
          ]
        : [{ label: 'Reapply', href: '/dashboard/user/become-seller', icon: UserPlus }]),
      { label: 'My Purchases', href: '/dashboard/seller/purchases', icon: ShoppingBag },
      { label: 'Wishlist', href: '/wishlist', icon: Heart },
      { label: 'Profile', href: '/dashboard/seller/profile', icon: UserCog },
    ];
  }

  return [
    { label: 'Overview', href: '/dashboard/user', icon: LayoutDashboard },
    { label: 'My Orders', href: '/dashboard/user/orders', icon: ShoppingBag },
    { label: 'Payments', href: '/dashboard/user/payments', icon: CreditCard },
    { label: 'My Reviews', href: '/dashboard/user/reviews', icon: Star },
    { label: 'Wishlist', href: '/wishlist', icon: Heart },
    { label: 'Become a Seller', href: '/dashboard/user/become-seller', icon: UserPlus },
    { label: 'Profile', href: '/dashboard/user/profile', icon: UserCog },
  ];
}
