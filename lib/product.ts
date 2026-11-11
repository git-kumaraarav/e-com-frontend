import type { Product, ProductPayload } from "@/types/backend";

export function normalizeProduct(product: ProductPayload): Product {
  const rawAttributes = product.attributes as unknown;
  const attributes = Array.isArray(rawAttributes)
    ? rawAttributes
        .filter(
          (attribute): attribute is Record<string, unknown> =>
            typeof attribute === "object" && attribute !== null,
        )
        .map((attribute, index) => ({
          id: Number(attribute.id ?? index),
          name: String(attribute.name ?? ""),
          value: String(attribute.value ?? ""),
        }))
    : rawAttributes && typeof rawAttributes === "object"
      ? (() => {
          const attribute = rawAttributes as Record<string, unknown>;
          if ("name" in attribute || "value" in attribute) {
            return [
              {
                id: Number(attribute.id ?? 0),
                name: String(attribute.name ?? ""),
                value: String(attribute.value ?? ""),
              },
            ];
          }
          return Object.entries(attribute).map(([name, value], index) => ({
            id: index,
            name,
            value: String(value),
          }));
        })()
      : [];

  const sizeVariants = (product.size_variants ?? []).map((variant) => ({
    size: String(variant.size),
    stock: Number(variant.stock),
    price: Number(variant.price),
  }));
  const variantPrices = sizeVariants
    .map((variant) => variant.price)
    .filter(Number.isFinite);

  return {
    ...product,
    title: product.name ?? product.title ?? "Product",
    name: product.name ?? product.title ?? "Product",
    slug: product.slug,
    category: product.category ?? "products",
    image: product.image ?? "/images/hero1.jpg",
    description: product.description ?? "",
    price: variantPrices.length
      ? Math.min(...variantPrices)
      : Number(product.price ?? 0),
    attributes,
    size_variants: sizeVariants,
  };
}
