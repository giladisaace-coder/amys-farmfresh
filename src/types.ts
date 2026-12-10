export type ProductCategory =
  | 'Handwash'
  | 'Liquid Soap'
  | 'Air Freshener'
  | 'Bleach'
  | 'Out of Stock';

export type FilterTab = 'All' | ProductCategory;

export interface ProductVariant {
  id: string;
  label: string;
  sizeLabel: string;
  packLabel: string;
  priceNaira: number;
  isBulk?: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Out of Stock'> | 'Glass Cleaner' | 'Disinfectant';
  filterGroup: ProductCategory;
  subtitle: string;
  description: string;
  inStock: boolean;
  image?: string;
  bulkImage?: string;
  video?: string;
  illustrationKey?: 'air-freshener' | 'bleach' | 'glass-cleaner' | 'disinfectant';
  variants: ProductVariant[];
}

export interface CartItem {
  productId: string;
  productName: string;
  variantId: string;
  variantLabel: string;
  unitPriceNaira: number;
  quantity: number;
}

export interface CustomerAccount {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  state: string;
  address: string;
  updatedAt: string;
}
