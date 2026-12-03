import type { components } from "./api.d";

export type ApiProduct = components["schemas"]["Product"];
export type ApiSizeVariant = components["schemas"]["SizeVariant"];
export type ProductImage = components["schemas"]["ProductImage"];
export type ProductVariant = components["schemas"]["ProductVariant"];
export type CarouselBanner = components["schemas"]["CarouselBanner"];
export type EventSaleBanner = components["schemas"]["EventSaleBanner"];
export type Banner = CarouselBanner | EventSaleBanner;
export type InstagramPost = components["schemas"]["InstagramPost"];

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

export type Product = {
  id: number;
  title: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  category: string;
  image: string;
  images: ProductImage[];
  size_variants?: SizeVariant[];
  related_variants?: ProductVariant[];
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
  attributes: ProductAttribute[];
};
