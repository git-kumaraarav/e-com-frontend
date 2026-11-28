import "server-only";

import apiFetch, {
  resolveCursorUrl,
  unwrap,
  unwrapPage,
} from "@/components/utils/apiFetch";
import { normalizeProduct } from "@/lib/product";
import type {
  CursorPage,
  Product,
  ProductListResponse,
  ProductResponse,
  ProductWritePayload,
} from "@/types/backend";

function normalizeProductPage(response: ProductListResponse): CursorPage<Product> {
  const page = unwrapPage(response);
  return {
    next: page.next,
    previous: page.previous,
    results: page.results.map(normalizeProduct),
  };
}

export async function listProductsPage(
  cursorUrl?: string,
): Promise<CursorPage<Product>> {
  const target = cursorUrl
    ? resolveCursorUrl(cursorUrl, "/api/products/")
    : "/api/products/";
  const response = await apiFetch<ProductListResponse>(target, { auth: "none" });
  return normalizeProductPage(response);
}

export async function listProducts(): Promise<Product[]> {
  return (await listProductsPage()).results;
}

export async function getProduct(slug: string): Promise<Product> {
  const response = await apiFetch<ProductResponse>(
    `/api/products/${encodeURIComponent(slug)}/`,
    { auth: "none" },
  );
  return normalizeProduct(unwrap(response));
}

export async function searchProductsPage(
  query: string,
  cursorUrl?: string,
): Promise<CursorPage<Product>> {
  const target = cursorUrl
    ? resolveCursorUrl(cursorUrl, "/api/search/")
    : `/api/search/?q=${encodeURIComponent(query)}`;
  const response = await apiFetch<ProductListResponse>(target, { auth: "none" });
  return normalizeProductPage(response);
}

export async function listNewlyLaunchedPage(
  cursorUrl?: string,
): Promise<CursorPage<Product>> {
  const target = cursorUrl
    ? resolveCursorUrl(cursorUrl, "/api/newly-launched/")
    : "/api/newly-launched/";
  const response = await apiFetch<ProductListResponse>(target, { auth: "none" });
  return normalizeProductPage(response);
}

export async function createProduct(body: ProductWritePayload): Promise<Product> {
  const response = await apiFetch<ProductResponse>("/api/products/", {
    method: "POST",
    body: JSON.stringify(body),
  });
  return normalizeProduct(unwrap(response));
}

export async function updateProduct(
  slug: string,
  body: Partial<ProductWritePayload>,
): Promise<Product> {
  const response = await apiFetch<ProductResponse>(
    `/api/products/${encodeURIComponent(slug)}/`,
    {
      method: "PATCH",
      body: JSON.stringify(body),
    },
  );
  return normalizeProduct(unwrap(response));
}

export const deleteProduct = (slug: string) =>
  apiFetch<void>(`/api/products/${encodeURIComponent(slug)}/`, {
    method: "DELETE",
  });
