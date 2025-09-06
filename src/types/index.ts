// src/types/index.ts
export interface Product {
  id: string;
  name: string;
  brand: string;
  size: string;
  currentPrice: number;
  oldPrice?: number;
  image: string;
  onSale?: boolean;
  category: 'dog' | 'cat' | 'rabbit' | 'bird' | 'pig' | 'fish';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  slug: string;
  image?: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type CurrentView = 'home' | 'cart' | string; // Update this line