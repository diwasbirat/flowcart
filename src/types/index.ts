 

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image: string;
  rating?: number;
  reviewsCount: number;
  features: string[];
  specs: Record<string, string>;
  stock: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  count: number;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  avatar: string;
  review: string;
  role: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface SalesDataPoint {
  date: string;
  current: number;
  previous: number;
}


export interface RecentOrder {
  id: string;
  customerName: string;
  customerInitials: string;
  customerAvatarBg: string;
  date: string;
  total: number;
  status: 'Delivered' | 'Processing' | 'Canceled' | 'Refunded';
}

export interface AdminStats  {
  title: string;
  value: string | number;
  change: string;
  trend: "up" | "down";
};
