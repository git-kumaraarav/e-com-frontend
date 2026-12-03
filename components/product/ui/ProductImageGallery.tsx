"use client";

import Image from "next/image";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { ProductImage } from "@/types/catalog";

interface ProductImageGalleryProps {
  title: string;
  primaryImage: string;
  images: ProductImage[];
}

export function ProductImageGallery({
  title,
  primaryImage,
  images,
}: ProductImageGalleryProps) {
  const galleryImages = buildGalleryImages(primaryImage, images);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const safeIndex =
    selectedIndex < galleryImages.length ? selectedIndex : 0;
  const activeImage = galleryImages[safeIndex] ?? primaryImage;
  const hasMultiple = galleryImages.length > 1;

  const showPrevious = () => {
    setSelectedIndex((prev) =>
      prev <= 0 ? galleryImages.length - 1 : prev - 1,
    );
  };

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev >= galleryImages.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <figure className="space-y-3 lg:sticky lg:top-24 lg:self-start">
      <Card className="group relative overflow-hidden rounded-2xl border-border/80">
        <div className="flex aspect-4/3 w-full items-center justify-center bg-muted/35 p-5 sm:aspect-square sm:p-8">
          <Image
            src={activeImage}
            alt={title}
            width={720}
            height={720}
            className="h-full max-h-120 w-full rounded-xl object-contain transition-transform duration-300"
            priority
            fetchPriority="high"
          />
        </div>

        {hasMultiple && (
          <>
            <Button
              variant="outline"
              size="icon"
              onClick={showPrevious}
              aria-label="Previous product image"
              className="absolute left-3 top-1/2 size-9 -translate-y-1/2 rounded-full bg-background/90 backdrop-blur-sm"
            >
              <FontAwesomeIcon
                icon={faChevronLeft}
                className="size-3.5"
                aria-hidden="true"
              />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={showNext}
              aria-label="Next product image"
              className="absolute right-3 top-1/2 size-9 -translate-y-1/2 rounded-full bg-background/90 backdrop-blur-sm"
            >
              <FontAwesomeIcon
                icon={faChevronRight}
                className="size-3.5"
                aria-hidden="true"
              />
            </Button>
            <Badge className="pointer-events-none absolute bottom-3 right-3 border-transparent bg-background/85 px-2.5 py-1 font-medium tabular-nums text-foreground shadow-xs backdrop-blur-sm">
              {safeIndex + 1} / {galleryImages.length}
            </Badge>
          </>
        )}
      </Card>

      {hasMultiple && (
        <div
          className="flex flex-wrap gap-2.5"
          role="group"
          aria-label="Product gallery thumbnails"
        >
          {galleryImages.map((src, index) => {
            const isSelected = index === safeIndex;
            return (
              <button
                key={`${src}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image ${index + 1} of ${galleryImages.length}`}
                aria-pressed={isSelected}
                className={`relative size-16 overflow-hidden rounded-xl border bg-card p-1 transition sm:size-18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isSelected
                    ? "border-primary ring-2 ring-primary/25"
                    : "border-border/80 opacity-75 hover:border-border hover:opacity-100"
                }`}
              >
                <Image
                  src={src}
                  alt={`${title} view ${index + 1}`}
                  width={72}
                  height={72}
                  fetchPriority="low"
                  className="h-full w-full rounded-lg object-contain"
                />
              </button>
            );
          })}
        </div>
      )}
    </figure>
  );
}

function buildGalleryImages(
  primaryImage: string,
  images: ProductImage[],
): string[] {
  const urls: string[] = [];
  const seen = new Set<string>();

  const pushUnique = (url: string | null | undefined) => {
    if (!url || seen.has(url)) return;
    seen.add(url);
    urls.push(url);
  };

  for (const item of images) {
    pushUnique(item.image);
  }

  if (urls.length === 0 || (primaryImage !== "/images/hero1.jpg" && !seen.has(primaryImage))) {
    if (primaryImage) {
      urls.unshift(primaryImage);
    }
  }

  return urls;
}
