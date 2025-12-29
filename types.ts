export interface Product {
  id: number;
  name: string;
  category: 'tshirt' | 'jeans' | 'shirt';
  price: number;
  image: string;
  badge?: string;
  sizes?: string[];
}

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
}

export type CategoryType = 'all' | 'tshirt' | 'jeans' | 'shirt';
