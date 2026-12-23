export type ListingCondition = 'new' | 'like-new' | 'used' | 'refurbished';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  listingCount: number;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  condition: ListingCondition;
  location: string;
  status: string;
  isFeatured: boolean;
  views: number;
  rejectionReason?: string | null;
  createdAt: string;
  category: { id: string; name: string; slug: string } | null;
  seller: {
    id: string;
    name: string;
    businessName: string | null;
    image: string | null;
    verified: boolean;
    memberSince: string | null;
    rating?: { average: number | null; count: number };
  } | null;
}

export interface PaginatedListings {
  items: Listing[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export interface SellerApplication {
  id: string;
  businessName: string;
  businessDescription: string;
  status: 'pending' | 'approved' | 'rejected';
  note: string | null;
  createdAt: string;
  reviewedAt: string | null;
}

export interface AdminApplication extends SellerApplication {
  source: 'upgrade' | 'registration';
  document: { publicId: string; format: string } | null;
  documentUrl: string | null;
  applicant: { id: string; name: string; email: string; image: string | null; role: string };
}

export interface AppNotification {
  id: string;
  type: string;
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
  createdAt: string;
}

export type OrderStatus =
  'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
export type PaymentStatus = 'unpaid' | 'paid' | 'failed' | 'refunded';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  amount: number;
  currency: string;
  listing: {
    id: string;
    title: string;
    image: string | null;
    condition?: string;
    location?: string;
  };
  buyer: { id: string; name: string } | null;
  seller: { id: string; name: string; businessName: string | null } | null;
  shippingAddress: ShippingAddress | null;
  payment: { transactionId: string; method: string | null } | null;
  timeline: { status: string; label: string; at: string }[];
  review: { rating: number; comment: string; createdAt: string } | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedOrders {
  items: Order[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export interface PublicReview {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  reviewer: string;
  listingTitle: string;
}

export interface MyReview {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  orderId: string;
  listing: { id: string; title: string; image: string | null };
}

export interface BuyerOverview {
  totalOrders: number;
  totalSpent: number;
  wishlistCount: number;
  recentOrders: Order[];
  recentReviews: MyReview[];
}

export interface MonthlyPoint {
  month: string;
  [key: string]: string | number;
}

export interface SellerOverview {
  listings: { total: number; active: number; pending: number; sold: number; rejected: number };
  totalOrders: number;
  revenue: number;
  pendingShipments: number;
  monthly: MonthlyPoint[];
  recentOrders: Order[];
}

export interface AdminOverview {
  totalUsers: number;
  sellers: { pending: number; approved: number; rejected: number };
  listings: { total: number; active: number; pending: number; sold: number; rejected: number };
  totalOrders: number;
  revenue: number;
  monthly: MonthlyPoint[];
  popularCategories: { name: string; count: number }[];
  applications: { pending: number; approved: number; rejected: number; monthly: MonthlyPoint[] };
}

export interface Account {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: 'user' | 'seller' | 'admin';
  sellerStatus: 'pending' | 'approved' | 'rejected' | null;
  businessName: string | null;
  isBanned: boolean;
  createdAt: string;
  purchases: number;
  listings: number;
  sales: number;
  revenue: number;
}

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  isActive: boolean;
  listingCount: number;
}

export interface Transaction {
  id: string;
  transactionId: string;
  orderId: string;
  amount: number;
  method: string | null;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  createdAt: string;
  paidAt: string | null;
  listingTitle: string;
  buyer: { id: string; name: string };
  seller: { id: string; name: string };
}

export interface TransactionsResponse {
  items: Transaction[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
  summary: { paid: number; refunded: number; pending: number };
}

export interface AdminReview {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  reviewer: { id: string; name: string };
  seller: { id: string; name: string };
  listingTitle: string;
}

export interface SellerProfile {
  id: string;
  name: string;
  businessName: string | null;
  businessDescription: string | null;
  image: string | null;
  memberSince: string | null;
  verified: boolean;
  rating: { average: number | null; count: number };
  listingCount: number;
}
