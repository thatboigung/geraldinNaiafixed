export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  rating: number;
  reviews: Review[];
  customizable: boolean;
  options?: string[];
}

export interface Review {
  user: string;
  rating: number;
  comment: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedOptions?: Record<string, string>;
}
