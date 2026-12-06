import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { CarouselItem } from "@/components/carousel/carousel";
import { BannerMedia } from "@/components/carousel/BannerMedia";
import { cn } from "@/lib/utils";
import type { Banner } from "@/types/backend";

export function getDisplayTitle(banner: Banner): string | null {
  const title = banner.title?.trim();
  if (!title || title.toLowerCase() === "banner") return null;
  return title;
}

function hasValidLink(url?: string | null): url is string {
  return Boolean(url && url.trim() !== "" && url.trim() !== "#");
}

type BannerSlideProps = {
  banner: Banner;
  index: number;
  total: number;
  isActive: boolean;
  hasMultipleSlides: boolean;
};

export function BannerSlide({
  banner,
  index,
  total,
  isActive,
  hasMultipleSlides,
}: BannerSlideProps) {
  const displayTitle = getDisplayTitle(banner);
  const destination = hasValidLink(banner.url) ? banner.url : null;
  const slideContent = (
    <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[2/1] lg:aspect-[21/10]">
      <BannerMedia
        src={banner.imageUrl}
        alt={banner.altText || displayTitle || "Featured banner"}
        isLcp={index === 0}
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 94vw, 1216px"
        imageClassName={cn(
          "transition-transform duration-700 ease-out motion-reduce:transition-none",
          hasMultipleSlides && !isActive ? "scale-[1.03]" : "scale-100",
        )}
      />

      {(displayTitle || destination) && (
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
            {destination && (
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
    <CarouselItem aria-label={`${index + 1} of ${total}`} className="pl-0">
      {destination ? (
        <Link
          href={destination}
          className="group/slide block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
          {slideContent}
        </Link>
      ) : (
        <div className="group/slide block w-full">{slideContent}</div>
      )}
    </CarouselItem>
  );
}
