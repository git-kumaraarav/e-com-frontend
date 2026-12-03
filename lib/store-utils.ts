import type {
  ApiProduct,
  CartItem as BackendCartItem,
  Product,
  SizeVariant,
  WishlistItem as BackendWishlistItem,
} from "@/types/backend";
import { normalizeProduct } from "@/lib/product";

export type User = { name?: string; email: string };
export type WishlistState = Product & { backendId?: number };

export type CartState = {
  variantId: number;
  cartItemId?: number;
  productId: number;
  name: string;
  title: string;
  slug: string;
  category: string;
  image: string;
  size: string;
  price: number;
  quantity: number;
};

export const STORAGE_KEYS = {
  cart: "user-cart-v2",
  wishlist: "user-wishlist",
  user: "user",
} as const;

const FALLBACK_PRODUCT: Product = {
  id: 0,
  title: "Product",
  name: "Product",
  slug: "",
  price: 0,
  description: "",
  category: "products",
  image: "/images/hero1.jpg",
  images: [],
  attributes: [],
  size_variants: [],
};

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function clearPersistedUserData() {
  localStorage.removeItem(STORAGE_KEYS.cart);
  localStorage.removeItem("user-cart");
  localStorage.removeItem(STORAGE_KEYS.wishlist);
  localStorage.removeItem(STORAGE_KEYS.user);
}

function productFromBackend(
  product: number | Product | ApiProduct,
): Product {
  return typeof product === "number"
    ? { ...FALLBACK_PRODUCT, id: product }
    : normalizeProduct(product);
}

export function mapCartItem(item: BackendCartItem): CartState {
  const details = item.item_details;
  return {
    variantId: Number(details.id),
    cartItemId: item.id,
    productId: Number(details.product_id),
    name: String(details.name ?? "Product"),
    title: String(details.name ?? "Product"),
    slug: String(details.slug ?? ""),
    category: "products",
    image: details.image || "/images/hero1.jpg",
    size: String(details.size ?? "Free Size"),
    price: Number(details.unit_price ?? 0),
    quantity: Number(details.quantity ?? 0),
  };
}

export function mapCartItems(items: BackendCartItem[]): CartState[] {
  return items
    .filter(
      (item) =>
        Boolean(item?.item_details) &&
        !Array.isArray(item.item_details) &&
        Number.isFinite(Number(item.item_details.id)),
    )
    .map(mapCartItem)
    .filter((item) => item.quantity > 0);
}

export function buildCartStateFromProduct(
  product: Product,
  variantId: number,
  quantity: number,
  variant?: SizeVariant,
  cartItemId?: number,
): CartState {
  return {
    variantId,
    cartItemId,
    productId: product.id,
    name: product.name,
    title: product.title,
    slug: product.slug,
    category: product.category,
    image: product.image || "/images/hero1.jpg",
    size: variant?.size ?? "Free Size",
    price: variant?.price ?? product.price,
    quantity,
  };
}

export function mapWishlistItem(item: BackendWishlistItem): WishlistState {
  return {
    ...productFromBackend(item.product),
    backendId: item.id,
  };
}
