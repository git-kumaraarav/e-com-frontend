"use client";

import { useState } from "react";
import type { SizeVariant } from "@/types/backend";
import { Button } from "@/components/ui/button";

export function ProductSizeSelector({
  variants,
}: {
  variants: SizeVariant[];
}) {
  const availableVariants = variants.filter((variant) => variant.stock > 0);
  const [selectedSize, setSelectedSize] = useState(
    availableVariants[0]?.size ?? "",
  );
  const selectedVariant = availableVariants.find(
    (variant) => variant.size === selectedSize,
  );

  if (!variants.length) return null;

  return (
    <div className="space-y-3">
      <div>
        <h2 className="font-semibold">Select size</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {variants.map((variant) => {
            const unavailable = variant.stock <= 0;
            const selected = variant.size === selectedSize;

            return (
              <Button
                key={variant.size}
                type="button"
                size="sm"
                variant={selected ? "default" : "outline"}
                disabled={unavailable}
                onClick={() => setSelectedSize(variant.size)}
                aria-pressed={selected}
              >
                {variant.size}
              </Button>
            );
          })}
        </div>
      </div>
      {selectedVariant && (
        <p className="text-sm text-muted-foreground">
          Selected size: <span className="font-medium">{selectedVariant.size}</span>
          {" · "}₹{selectedVariant.price.toFixed(2)}
        </p>
      )}
    </div>
  );
}
