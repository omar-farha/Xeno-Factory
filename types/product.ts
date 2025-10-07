export interface ShopifyImage {
  id: number;
  product_id: number;
  src: string;
  alt: string | null;
}

export interface ShopifyVariant {
  id: number;
  product_id: number;
  title: string;
  price: string;
  sku: string;
  inventory_quantity: number;
  inventory_management: string | null;
}

export interface ShopifyProduct {
  id: number;
  title: string;
  body_html: string;
  vendor: string;
  product_type: string;
  created_at: string;
  handle: string;
  updated_at: string;
  published_at: string;
  tags: string;
  status: string;
  variants: ShopifyVariant[];
  images: ShopifyImage[];
}

export interface Product {
  id: number;
  title: string;
  description: string;
  sku: string;
  inventory: number;
  location: string;
  image: string;
  price: string;
  productType: string;
  tags: string[];
  variants: ShopifyVariant[];
  images: ShopifyImage[];
  updatedAt: string;
  createdAt: string;
}

export type SortOption = 'name-asc' | 'name-desc' | 'inventory-asc' | 'inventory-desc' | 'price-asc' | 'price-desc' | 'date-asc' | 'date-desc';
export type FilterStatus = 'all' | 'in-stock' | 'low-stock' | 'out-of-stock';
