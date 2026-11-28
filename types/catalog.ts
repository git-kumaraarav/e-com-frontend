import type { BackendResponseFormat, CursorPageResponse } from "./api";

export type ProductAttribute = {
  id: number;
  name: string;
  value: string;
};

export type SizeVariant = {
  id?: number;
  size: string;
  stock: number;
  price: number;
  product?: number;
};

export type SizeVariantPayload = {
  id?: number;
  size: string | number;
  stock: string | number;
  price: string | number;
  product?: number;
};

export type ProductVariant = {
  id: number;
  name: string;
  slug: string;
  url?: string;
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
  size_variants?: SizeVariant[];
  related_variants?: ProductVariant[];
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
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
  size_variants?: SizeVariantPayload[];
  related_variants?: ProductVariant[];
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
  category?: string;
  title?: string;
  price?: string | number;
};

export type ProductWritePayload = {
  name: string;
  description?: string;
  image?: string | null;
  attributes?: Record<string, unknown>;
  is_active?: boolean;
  related_variant_ids?: number[];
};

export type ProductResponse =
  | ProductPayload
  | BackendResponseFormat<ProductPayload>;

export type ProductListResponse = CursorPageResponse<ProductPayload>;
export type productType = Product;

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
  created_at?: string;
};

export type InstagramPost = {
  id: number;
  insta_id: string;
  caption?: string | null;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM" | string;
  media_url: string;
  thumbnail_url?: string | null;
  permalink: string;
  timestamp: string;
};
