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
