"use client";

import { useState } from "react";
import type { SizeVariant } from "@/types/backend";
import { Button } from "@/components/ui/button";

export function ProductSizeSelector({
  variants = [],
  selectedSize: controlledSize,
  onSelectSize,
}: {
  variants?: SizeVariant[];
  selectedSize?: string;
  onSelectSize?: (size: string) => void;
}) {
  const availableVariants = variants.filter((variant) => variant.stock > 0);
  const [internalSize, setInternalSize] = useState(
    availableVariants[0]?.size ?? "",
  );
  const activeSize = controlledSize ?? internalSize;
  const setSize = onSelectSize ?? setInternalSize;

  const selectedVariant = variants.find(
    (variant) => variant.size === activeSize,
  );

  if (!variants.length) return null;

  return (
    <div className="space-y-3">
      <div>
        <h2 className="font-semibold">Select size</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {variants.map((variant) => {
            const unavailable = variant.stock <= 0;
            const selected = variant.size === activeSize;

            return (
              <Button
                key={variant.id ?? variant.size}
                type="button"
                size="sm"
                variant={selected ? "default" : "outline"}
                disabled={unavailable}
                onClick={() => setSize(variant.size)}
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
          {selectedVariant.stock > 0
            ? ` · ${selectedVariant.stock} in stock`
            : " · Out of stock"}
        </p>
      )}
    </div>
  );
}
