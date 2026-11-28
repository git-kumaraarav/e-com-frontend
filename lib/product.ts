import type { Product, ProductPayload, SizeVariant } from "@/types/backend";

function normalizeAttributes(rawAttributes: unknown) {
  if (Array.isArray(rawAttributes)) {
    return rawAttributes
      .filter(
        (attribute): attribute is Record<string, unknown> =>
          typeof attribute === "object" && attribute !== null,
      )
      .map((attribute, index) => ({
        id: Number(attribute.id ?? index),
        name: String(attribute.name ?? ""),
        value: String(attribute.value ?? ""),
      }));
  }

  if (rawAttributes && typeof rawAttributes === "object") {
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
  }

  return [];
}

export function normalizeSizeVariant(variant: {
  id?: number;
  size: string | number;
  stock: string | number;
  price: string | number;
  product?: number;
}): SizeVariant {
  return {
    ...(variant.id !== undefined ? { id: Number(variant.id) } : {}),
    ...(variant.product !== undefined ? { product: Number(variant.product) } : {}),
    size: String(variant.size),
    stock: Number(variant.stock),
    price: Number(variant.price),
  };
}

export function normalizeProduct(product: ProductPayload): Product {
  const sizeVariants = (product.size_variants ?? []).map(normalizeSizeVariant);
  const variantPrices = sizeVariants
    .map((variant) => variant.price)
    .filter(Number.isFinite);

  return {
    ...product,
    title: product.name ?? product.title ?? "Product",
    name: product.name ?? product.title ?? "Product",
    slug: product.slug,
    category: product.category ?? "products",
    image: product.image || "/images/hero1.jpg",
    description: product.description ?? "",
    price: variantPrices.length
      ? Math.min(...variantPrices)
      : Number(product.price ?? 0),
    attributes: normalizeAttributes(product.attributes),
    size_variants: sizeVariants,
    related_variants: product.related_variants ?? [],
  };
}

/**
 * Merges SizeVariant IDs fetched from /api/size-variants/ into a product
 * when the product payload does not include variant IDs directly.
 */
export function attachSizeVariantIds(
  product: Product,
  allVariants: SizeVariant[],
): Product {
  const existing = product.size_variants ?? [];
  if (!existing.length || existing.every((variant) => variant.id !== undefined)) {
    return product;
  }

  const productVariants = allVariants.filter(
    (variant) => variant.product === product.id,
  );
  if (!productVariants.length) return product;

  const enriched = existing.map((variant) => {
    if (variant.id !== undefined) return variant;
    const match = productVariants.find(
      (candidate) => candidate.size === variant.size,
    );
    return match?.id !== undefined ? { ...variant, id: match.id } : variant;
  });

  return {
    ...product,
    size_variants: enriched,
  };
}
