export type Language = 'uz' | 'ru' | 'en';

export interface Translation {
  [key: string]: {
    uz: string;
    ru: string;
    en: string;
  };
}

export interface Product {
  id: string;
  name: { uz: string; ru: string; en: string };
  category: string;
  price: number;
  description: { uz: string; ru: string; en: string };
  images: string[];
  dimensions: string;
  material: { uz: string; ru: string; en: string };
  style: 'classic' | 'modern' | 'loft' | 'minimalism';
  color: string;
  assembly: 'none' | 'partial' | 'full';
  inStock: boolean;
  rating: number;
  reviewsCount: number;
}

export interface Category {
  id: string;
  name: { uz: string; ru: string; en: string };
  slug: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}
