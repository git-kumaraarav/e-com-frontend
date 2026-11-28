"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause, faPlay } from "@fortawesome/free-solid-svg-icons";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/carousel/carousel";
import type { Banner } from "@/types/backend";

const HeroCarousel = ({ banners }: { banners: Banner[] }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const autoplayPlugin = useMemo(
    () => Autoplay({ delay: 4200, stopOnInteraction: false }),
    [],
  );

  useEffect(() => {
    if (!api) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      autoplayPlugin.stop();
    }

    const syncSelection = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    const syncPlaybackState = () => {
      setIsPlaying(!prefersReducedMotion && autoplayPlugin.isPlaying());
    };

    queueMicrotask(() => {
      syncSelection();
      syncPlaybackState();
    });

    api.on("select", syncSelection);
    api.on("autoplay:play", syncPlaybackState);
    api.on("autoplay:stop", syncPlaybackState);

    return () => {
      api.off("select", syncSelection);
      api.off("autoplay:play", syncPlaybackState);
      api.off("autoplay:stop", syncPlaybackState);
    };
  }, [api, autoplayPlugin]);

  const togglePlayback = useCallback(() => {
    if (autoplayPlugin.isPlaying()) {
      autoplayPlugin.stop();
      setIsPlaying(false);
    } else {
      autoplayPlugin.play();
      setIsPlaying(true);
    }
  }, [autoplayPlugin]);

  if (banners.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-border/80 bg-card shadow-md">
      <Carousel
        setApi={setApi}
        opts={{ loop: banners.length > 1 }}
        plugins={[autoplayPlugin]}
        className="w-full"
      >
        <CarouselContent className="-ml-0">
          {banners.map((item, index) => (
            <CarouselItem key={item.id} className="w-full pl-0">
              <Link
                href={item.url}
                className="group relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Image
                  src={item.imageUrl}
                  alt={item.altText}
                  className="aspect-[16/9] max-h-[460px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  height={460}
                  width={1200}
                  loading={index === 0 ? "eager" : "lazy"}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
                />
                {item.title && (
                  <div className="pointer-events-none absolute bottom-12 left-5 right-16 sm:bottom-6 sm:left-7">
                    <span className="inline-block rounded-full bg-background/90 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm sm:text-sm">
                      {item.title}
                    </span>
                  </div>
                )}
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>

        {banners.length > 1 && (
          <>
            <CarouselPrevious className="left-3 top-1/2 z-10 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-border/80 bg-card/90 text-foreground shadow-md backdrop-blur-sm transition-transform hover:scale-105 hover:bg-card disabled:opacity-40" />
            <CarouselNext className="right-3 top-1/2 z-10 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-border/80 bg-card/90 text-foreground shadow-md backdrop-blur-sm transition-transform hover:scale-105 hover:bg-card disabled:opacity-40" />

            <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-2.5 py-1.5 backdrop-blur-sm">
              <div className="flex items-center gap-1.5" role="group" aria-label="Slide indicators">
                {banners.map((banner, index) => {
                  const active = index === selectedIndex;
                  return (
                    <button
                      key={banner.id}
                      type="button"
                      onClick={() => api?.scrollTo(index)}
                      aria-label={`Go to slide ${index + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        active
                          ? "w-6 bg-white"
                          : "w-2 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                className="inline-flex size-6 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30"
              >
                <FontAwesomeIcon
                  icon={isPlaying ? faPause : faPlay}
                  className="size-2.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </>
        )}
      </Carousel>
    </div>
  );
};

export default HeroCarousel;
