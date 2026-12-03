import type {
  ApiProduct,
  ApiSizeVariant,
  Product,
  SizeVariant,
} from "@/types/backend";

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

export function normalizeSizeVariant(
  variant: (ApiSizeVariant | SizeVariant) & { product?: number },
): SizeVariant {
  return {
    ...(variant.id !== undefined ? { id: Number(variant.id) } : {}),
    ...(variant.product !== undefined
      ? { product: Number(variant.product) }
      : {}),
    size: String(variant.size ?? "Free Size"),
    stock: Number(variant.stock ?? 0),
    price: Number(variant.price ?? 0),
  };
}

export function normalizeProduct(product: ApiProduct | Product): Product {
  const sizeVariants = (product.size_variants ?? []).map(normalizeSizeVariant);
  const variantPrices = sizeVariants
    .map((variant) => variant.price)
    .filter(Number.isFinite);
  const images = product.images ?? [];
  const fallbackImage =
    images.find((entry) => Boolean(entry.image))?.image ??
    ("image" in product && typeof product.image === "string"
      ? product.image
      : undefined) ??
    "/images/hero1.jpg";

  return {
    id: product.id,
    title: product.name || "Product",
    name: product.name || "Product",
    slug: product.slug ?? "",
    category: "category" in product && product.category ? product.category : "products",
    image: fallbackImage,
    images,
    description: product.description ?? "",
    price: variantPrices.length
      ? Math.min(...variantPrices)
      : "price" in product
        ? Number(product.price ?? 0)
        : 0,
    attributes: normalizeAttributes(product.attributes),
    size_variants: sizeVariants,
    related_variants: product.related_variants ?? [],
    is_active: product.is_active,
    created_at: product.created_at,
    updated_at: product.updated_at,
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
