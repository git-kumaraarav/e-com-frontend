"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faPause,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/carousel/carousel";
import { BannerMedia } from "@/components/carousel/BannerMedia";
import { cn } from "@/lib/utils";
import type { Banner } from "@/types/backend";

function getDisplayTitle(banner: Banner): string | null {
  const title = banner.title?.trim();
  if (!title || title.toLowerCase() === "banner") return null;
  return title;
}

function hasValidLink(url?: string | null): url is string {
  return Boolean(url && url.trim() !== "" && url.trim() !== "#");
}

const HeroCaroursel = ({ banners }: { banners: Banner[] }) => {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(banners.length > 1);
  const [statusAnnouncement, setStatusAnnouncement] = useState("");
  const hasInteractedRef = useRef(false);
  const settledIndexRef = useRef(0);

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

    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const snap = api.selectedScrollSnap();
      settledIndexRef.current = snap;
      setSelectedIndex(snap);
      if (autoplay) {
        setIsPlaying(autoplay.isPlaying());
      } else {
        setIsPlaying(false);
      }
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
      autoplay.stop();
    } else {
      autoplay.play();
    }
  }, [api]);

  if (banners.length === 0) return null;

  return (
    <div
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
          {banners.map((item, index) => {
            const displayTitle = getDisplayTitle(item);
            const hasDestination = hasValidLink(item.url);
            const isActive = index === selectedIndex;

            const slideInner = (
              <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[2/1] lg:aspect-[21/10]">
                <BannerMedia
                  src={item.imageUrl}
                  alt={item.altText || displayTitle || "Featured banner"}
                  isLcp={index === 0}
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 94vw, 1216px"
                  imageClassName={cn(
                    "transition-transform duration-700 ease-out motion-reduce:transition-none",
                    hasMultipleSlides && !isActive
                      ? "scale-[1.03]"
                      : "scale-100",
                  )}
                />

                {(displayTitle || hasDestination) && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                    />
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-start justify-end p-4 sm:p-7",
                        hasMultipleSlides && "pb-12 sm:pr-44 sm:pb-7",
                      )}
                    >
                      {displayTitle && (
                        <h2 className="max-w-xl font-heading text-lg font-bold tracking-tight text-white drop-shadow-sm sm:text-2xl lg:text-3xl">
                          {displayTitle}
                        </h2>
                      )}
                      {hasDestination && (
                        <span className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/95 px-4 py-1.5 text-xs font-semibold text-zinc-950 shadow-sm transition-transform duration-200 group-hover/slide:translate-x-0.5 sm:text-sm">
                          <span>Explore collection</span>
                          <FontAwesomeIcon
                            icon={faArrowRight}
                            className="size-3"
                            aria-hidden="true"
                          />
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            );

            return (
              <CarouselItem
                key={item.id}
                aria-label={`${index + 1} of ${banners.length}`}
                className="pl-0"
              >
                {hasDestination ? (
                  <Link
                    href={item.url!}
                    className="group/slide block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                  >
                    {slideInner}
                  </Link>
                ) : (
                  <div className="group/slide block w-full">{slideInner}</div>
                )}
              </CarouselItem>
            );
          })}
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

export default HeroCaroursel;
