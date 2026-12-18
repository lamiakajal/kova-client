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
