export type ProductAttribute = {
  id: number;
  name: string;
  value: string;
};

export type SizeVariant = {
  size: string;
  stock: number;
  price: number;
};

export type Product = {
  id: number;
  title: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  category: string;
  image: string;
  size_variants: SizeVariant[];
  is_active?: boolean;
  rating?: {
    rate: number;
    count: number;
  };
  attributes: ProductAttribute[];
};

export type ProductPayload = {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string | null;
  attributes?: Record<string, unknown> | ProductAttribute[];
  size_variants?: Array<{
    size: string | number;
    stock: string | number;
    price: string | number;
  }>;
  is_active?: boolean;
  category?: string;
  title?: string;
  price?: string | number;
};

export type BackendUser = {
  id?: number;
  username?: string;
  name?: string;
  email: string;
};

export type OrderItem = {
  product_id: number;
  quantity: number;
};

export type Order = {
  id: number;
  shipping_address: string;
  items: OrderItem[];
  status?: string;
  total?: number | string;
  created_at?: string;
};

export type Banner = {
  id: number;
  title: string;
  description?: string;
  altText: string;
  imageUrl: string;
  url: string;
  is_active?: boolean;
  starts_at?: string;
  ends_at?: string;
};

export type CartItem = {
  id: number;
  user?: number;
  product: number | Product | ProductPayload;
  quantity: number;
};

export type WishlistItem = {
  id: number;
  user?: number;
  product: number | Product | ProductPayload;
};

export type CursorPage<T> = {
  next: string | null;
  previous: string | null;
  results: T[];
};

export type BackendResponseFormat<T = unknown> = {
  status?: boolean;
  status_code?: number;
  statusCode?: number;
  data?: T;
  error?: unknown;
};

export type CursorPageResponse<T> =
  | CursorPage<T>
  | BackendResponseFormat<CursorPage<T>>;

export type ProductResponse = ProductPayload | BackendResponseFormat<ProductPayload>;
export type ProductListResponse = CursorPageResponse<ProductPayload>;
export type productType = Product;
