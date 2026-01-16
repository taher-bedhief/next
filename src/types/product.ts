// src/types/product.ts
export type AllProduct = {
  _id: string;
  slug?: string;
  title: string;
  description: string;
  price: number;
  oldPrice?: number;
  categories: string[];
  image: string[];
  shop_category: string;
  unit_of_measure: string;

  rating?: number;
  amount?: number;
  colors?: string[];
  sizes?: string[];
  authors?: string[];
};
