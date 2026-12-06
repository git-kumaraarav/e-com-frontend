"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPause, faPlay } from "@fortawesome/free-solid-svg-icons";
import {
  Carousel,
  CarouselContent,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/carousel/carousel";
import { BannerSlide, getDisplayTitle } from "@/components/carousel/BannerSlide";
import { cn } from "@/lib/utils";
import type { Banner } from "@/types/backend";

const HeroCarousel = ({ banners }: { banners: Banner[] }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(banners.length > 1);
  const [statusAnnouncement, setStatusAnnouncement] = useState("");
  const hasInteractedRef = useRef(false);
  const settledIndexRef = useRef(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const isInViewportRef = useRef(true);
  const userPausedRef = useRef(false);

  const hasMultipleSlides = banners.length > 1;

  const plugins = useMemo(
    () =>
      hasMultipleSlides
        ? [
            Autoplay({
              delay: 4500,
              playOnInit: true,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
              stopOnFocusIn: true,
            }),
          ]
        : [],
    [hasMultipleSlides],
  );

  useEffect(() => {
    if (!api) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const autoplay = api.plugins()?.autoplay;

    if (prefersReducedMotion && autoplay) {
      autoplay.stop();
    }

    const carouselElement = carouselRef.current;
    const observer =
      carouselElement && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              const isVisible =
                entry.isIntersecting && entry.intersectionRatio >= 0.5;
              isInViewportRef.current = isVisible;

              if (!isVisible) {
                autoplay?.stop();
                return;
              }

              if (
                autoplay &&
                !prefersReducedMotion &&
                !userPausedRef.current &&
                !autoplay.isPlaying()
              ) {
                autoplay.play();
              }
            },
            { threshold: [0, 0.5] },
          )
        : null;

    if (carouselElement) observer?.observe(carouselElement);

    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const snap = api.selectedScrollSnap();
      settledIndexRef.current = snap;
      setSelectedIndex(snap);
      setIsPlaying(autoplay?.isPlaying() ?? false);
    });

    const handleSelect = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    const handleSettle = () => {
      const nextIndex = api.selectedScrollSnap();
      if (
        hasInteractedRef.current &&
        nextIndex !== settledIndexRef.current
      ) {
        const banner = banners[nextIndex];
        const title = banner ? getDisplayTitle(banner) : null;
        setStatusAnnouncement(
          `Slide ${nextIndex + 1} of ${banners.length}${title ? `: ${title}` : ""}`,
        );
      }
      settledIndexRef.current = nextIndex;
    };

    const handlePlay = () => setIsPlaying(true);
    const handleStop = () => setIsPlaying(false);

    api.on("select", handleSelect);
    api.on("settle", handleSettle);
    api.on("autoplay:play", handlePlay);
    api.on("autoplay:stop", handleStop);

    return () => {
      cancelled = true;
      observer?.disconnect();
      api.off("select", handleSelect);
      api.off("settle", handleSettle);
      api.off("autoplay:play", handlePlay);
      api.off("autoplay:stop", handleStop);
    };
  }, [api, banners]);

  const toggleAutoplay = useCallback(() => {
    const autoplay = api?.plugins()?.autoplay;
    if (!autoplay) return;

    if (autoplay.isPlaying()) {
      userPausedRef.current = true;
      autoplay.stop();
    } else {
      userPausedRef.current = false;
      if (isInViewportRef.current) {
        autoplay.play();
      }
    }
  }, [api]);

  if (banners.length === 0) return null;

  return (
    <div
      ref={carouselRef}
      className="group/hero relative w-full overflow-hidden rounded-2xl border border-border/70 bg-card shadow-xl ring-1 ring-black/5 dark:ring-white/10"
      onKeyDownCapture={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          hasInteractedRef.current = true;
        }
      }}
    >
      <Carousel
        setApi={setApi}
        opts={{
          loop: hasMultipleSlides,
          align: "start",
        }}
        plugins={plugins}
        aria-label="Featured collections carousel"
        className="w-full"
      >
        {hasMultipleSlides && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[11px] font-medium tracking-wider text-white/95 tabular-nums shadow-sm backdrop-blur-md sm:top-4 sm:left-5"
          >
            <span
              className={cn(
                "size-1.5 rounded-full transition-colors",
                isPlaying ? "bg-emerald-400" : "bg-white/60",
              )}
            />
            <span>
              {String(selectedIndex + 1).padStart(2, "0")} /{" "}
              {String(banners.length).padStart(2, "0")}
            </span>
          </div>
        )}

        <CarouselContent className="ml-0">
          {banners.map((banner, index) => (
            <BannerSlide
              key={banner.id}
              banner={banner}
              index={index}
              total={banners.length}
              isActive={index === selectedIndex}
              hasMultipleSlides={hasMultipleSlides}
            />
          ))}
        </CarouselContent>

        {hasMultipleSlides && (
          <div
            onClickCapture={() => {
              hasInteractedRef.current = true;
            }}
          >
            <CarouselPrevious className="left-3 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/45 text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/70 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-30 sm:left-4 sm:size-11 md:opacity-0 md:group-hover/hero:opacity-100 md:focus-visible:opacity-100" />
            <CarouselNext className="right-3 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/45 text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-black/70 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-30 sm:right-4 sm:size-11 md:opacity-0 md:group-hover/hero:opacity-100 md:focus-visible:opacity-100" />

            <div className="absolute right-3 bottom-3 z-20 flex items-center gap-1 rounded-full border border-white/20 bg-black/45 px-2 py-1 shadow-lg backdrop-blur-md sm:right-5 sm:bottom-4">
              <nav aria-label="Choose a slide" className="flex items-center">
                {banners.map((banner, index) => {
                  const isCurrent = index === selectedIndex;
                  return (
                    <button
                      key={banner.id}
                      type="button"
                      onClick={() => api?.scrollTo(index)}
                      aria-label={`Go to slide ${index + 1}`}
                      aria-current={isCurrent ? "true" : undefined}
                      className="flex min-h-6 min-w-6 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none",
                          isCurrent
                            ? "w-6 bg-white ring-1 ring-white/50"
                            : "w-1.5 bg-white/50 hover:bg-white/80",
                        )}
                      />
                    </button>
                  );
                })}
              </nav>
              <span
                aria-hidden="true"
                className="mx-0.5 h-3.5 w-px bg-white/25"
              />
              <button
                type="button"
                onClick={toggleAutoplay}
                aria-label={
                  isPlaying ? "Pause slide rotation" : "Play slide rotation"
                }
                aria-pressed={!isPlaying}
                className="flex min-h-6 min-w-6 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <FontAwesomeIcon
                  icon={isPlaying ? faPause : faPlay}
                  className="size-2.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        )}

        <p className="sr-only" role="status" aria-live="polite">
          {statusAnnouncement}
        </p>
      </Carousel>
    </div>
  );
};

export default HeroCarousel;
