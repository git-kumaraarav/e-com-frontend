"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type BannerMediaProps = {
  src: string;
  alt: string;
  sizes: string;
  /** Treat as primary above-the-fold LCP media when true. */
  isLcp?: boolean;
  /** Threshold ratio delta above which `object-contain` + blurred ambient fill prevents cropping. */
  containThreshold?: number;
  className?: string;
  imageClassName?: string;
};

/**
 * Renders a banner image inside a fixed-aspect frame without gutter gaps or severe cropping.
 * Matches `object-cover` when aspect ratios are close and adapts to `object-contain`
 * over a color-matched ambient blur layer when a banner's aspect differs notably.
 */
export function BannerMedia({
  src,
  alt,
  sizes,
  isLcp = false,
  containThreshold = 1.28,
  className,
  imageClassName,
}: BannerMediaProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [useContain, setUseContain] = useState(false);

  const evaluateFit = useCallback(() => {
    const container = containerRef.current;
    const img = imgRef.current;
    if (!container || !img || !img.naturalWidth || !img.naturalHeight) return;

    const { width, height } = container.getBoundingClientRect();
    if (!width || !height) return;

    const boxRatio = width / height;
    const naturalRatio = img.naturalWidth / img.naturalHeight;
    const mismatch = Math.max(naturalRatio / boxRatio, boxRatio / naturalRatio);

    setUseContain(mismatch > containThreshold);
  }, [containThreshold]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      evaluateFit();
    });
    observer.observe(container);

    return () => observer.disconnect();
  }, [evaluateFit]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative size-full overflow-hidden bg-muted/50",
        className,
      )}
    >
      {useContain && (
        <>
          <Image
            src={src}
            alt=""
            aria-hidden="true"
            fill
            sizes={sizes}
            quality={40}
            loading={isLcp ? "eager" : "lazy"}
            className="pointer-events-none scale-110 object-cover opacity-55 blur-2xl saturate-150 select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/15"
          />
        </>
      )}

      <Image
        ref={imgRef}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={75}
        loading={isLcp ? "eager" : "lazy"}
        fetchPriority={isLcp ? "high" : "low"}
        onLoad={evaluateFit}
        className={cn(
          "block size-full object-center",
          useContain ? "object-contain" : "object-cover",
          imageClassName,
        )}
      />
    </div>
  );
}
