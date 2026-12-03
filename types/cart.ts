import type { components } from "./api.d";
import type { ApiProduct, Product } from "./catalog";

export type Cart = components["schemas"]["Cart"];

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

export type CartItem = Omit<components["schemas"]["CartItem"], "item_details"> & {
  item_details: CartItemDetails;
};

export type ApiWishList = components["schemas"]["WishList"];

export type WishlistItem = Omit<ApiWishList, "product"> & {
  product: number | Product | ApiProduct;
};
