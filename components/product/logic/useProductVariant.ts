"use client";

import { useState } from "react";
import type { SizeVariant } from "@/types/backend";

export function useProductVariant(variants: SizeVariant[] = []) {
  const availableVariants = variants.filter((variant) => variant.stock > 0);
  const defaultSize = availableVariants[0]?.size ?? variants[0]?.size ?? "";
  const [selectedSize, setSelectedSize] = useState(defaultSize);

  const selectedVariant =
    variants.find((variant) => variant.size === selectedSize) ??
    availableVariants[0] ??
    variants[0];

  return {
    selectedSize: selectedVariant?.size ?? selectedSize,
    setSelectedSize,
    selectedVariant,
    hasAvailableVariant: availableVariants.length > 0,
  };
}
