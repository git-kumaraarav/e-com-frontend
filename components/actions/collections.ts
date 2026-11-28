"use server";

import {
  addWishlistItem,
  getProduct,
  listCartItems,
  listProducts,
  listSizeVariants,
  listWishlistItems,
  removeWishlistItem,
  upsertCartItem,
} from "@/lib/api";
import { normalizeProduct } from "@/lib/product";
import { UnauthorizedError } from "@/lib/errors";
import type {
  CartItem,
  Product,
  ProductPayload,
  WishlistItem,
} from "@/types/backend";

export type ClientCartItem = CartItem;
export type ClientWishlistItem = Omit<WishlistItem, "product"> & {
  product: Product;
};

async function resolveProduct(
  product: number | Product | ProductPayload,
  products: Map<number, Product>,
  pendingProducts: Map<number, Promise<Product>>,
  productListPromise: Promise<Product[]>,
) {
  if (typeof product !== "number") {
    const normalized = normalizeProduct(product);
    products.set(normalized.id, normalized);
    return normalized;
  }

  const cached = products.get(product);
  if (cached) return cached;

  const pending = pendingProducts.get(product);
  if (pending) return pending;

  const request = productListPromise
    .then((productList) => {
      const productSummary = productList.find((entry) => entry.id === product);
      if (!productSummary?.slug) {
        throw new Error(`Product ${product} does not have a slug.`);
      }
      return getProduct(productSummary.slug);
    })
    .then((resolved) => {
      products.set(resolved.id, resolved);
      pendingProducts.delete(product);
      return resolved;
    })
    .catch((error) => {
      pendingProducts.delete(product);
      throw error;
    });

  pendingProducts.set(product, request);
  return request;
}

export async function loadCollections(): Promise<{
  cart: ClientCartItem[];
  wishlist: ClientWishlistItem[];
  authenticated: boolean;
}> {
  try {
    const [cartItems, wishlistItems] = await Promise.all([
      listCartItems(),
      listWishlistItems(),
    ]);
    const products = new Map<number, Product>();
    const pendingProducts = new Map<number, Promise<Product>>();
    const hasNumericProduct = wishlistItems.some(
      (item) => typeof item.product === "number",
    );
    const productListPromise = hasNumericProduct
      ? listProducts()
      : Promise.resolve([]);

    return {
      cart: cartItems,
      wishlist: await Promise.all(
        wishlistItems.map(async (item) => ({
          ...item,
          product: await resolveProduct(
            item.product,
            products,
            pendingProducts,
            productListPromise,
          ),
        })),
      ),
      authenticated: true,
    };
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return { cart: [], wishlist: [], authenticated: false };
    }
    throw error;
  }
}

export async function resolveSizeVariantIdAction(
  productId: number,
  preferredSize?: string,
): Promise<number | null> {
  const variants = await listSizeVariants();
  const productVariants = variants.filter(
    (variant) => variant.product === productId && variant.id !== undefined,
  );
  if (!productVariants.length) return null;

  if (preferredSize) {
    const exact = productVariants.find(
      (variant) => variant.size === preferredSize,
    );
    if (exact?.id !== undefined) return exact.id;
  }

  const inStock = productVariants.find((variant) => variant.stock > 0);
  return (inStock ?? productVariants[0])?.id ?? null;
}

export async function createRemoteCartItem(
  sizeVariantId: number,
  quantity = 1,
) {
  return upsertCartItem(sizeVariantId, quantity);
}

export async function updateRemoteCartItem(
  sizeVariantId: number,
  quantity: number,
) {
  return upsertCartItem(sizeVariantId, quantity);
}

export async function deleteRemoteCartItem(sizeVariantId: number) {
  return upsertCartItem(sizeVariantId, 0);
}

export async function createRemoteWishlistItem(product: number) {
  return addWishlistItem(product);
}

export async function deleteRemoteWishlistItem(id: number) {
  return removeWishlistItem(id);
}
