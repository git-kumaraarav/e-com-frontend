"use client";

import type { Product } from "@/types/backend";
import { ProductSizeSelector } from "@/components/product/ProductSizeSelector";
import ProductActions from "@/components/product/ProductActions";
import { useProductVariant } from "@/components/product/logic/useProductVariant";

export function ProductDetailPurchase({ product }: { product: Product }) {
  const variants = product.size_variants ?? [];
  const { selectedSize, setSelectedSize, selectedVariant } =
    useProductVariant(variants);

  const displayPrice = selectedVariant?.price ?? product.price;

  return (
    <div className="space-y-layout">
      <div className="border-b pb-5">
        <p className="text-3xl font-semibold text-primary">
          ₹{displayPrice.toFixed(2)}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {selectedVariant
            ? `Price for size ${selectedVariant.size}`
            : "Starting price"}
        </p>
      </div>

      <ProductSizeSelector
        variants={variants}
        selectedSize={selectedSize}
        onSelectSize={setSelectedSize}
      />

      <ProductActions product={product} selectedVariant={selectedVariant} />
    </div>
  );
}
