import type { Product, ProductPayload } from "./catalog";

export type CartItemDetails = {
  id: number; // SizeVariant ID
  product_id: number;
  name: string;
  slug: string;
  image: string | null;
  size: string;
  unit_price: string | number;
  quantity: number;
};

export type CartItem = {
  id: number;
  item_details: CartItemDetails;
};

export type CartObjectPayload = {
  id: number;
  item_details?: CartItemDetails | CartItemDetails[];
  items?: Array<CartItem | CartObjectPayload | CartItemDetails>;
};

export type WishlistItem = {
  id: number;
  product: number | Product | ProductPayload;
  added_at?: string;
};
