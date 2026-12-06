import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { BannerMedia } from "@/components/carousel/BannerMedia";
import { isBannerActiveNow } from "@/lib/banners";
import { listEventBanners } from "@/lib/api";
import type { Banner } from "@/types/backend";

const EventSale = async () => {
  let banners: Banner[] = [];

  try {
    banners = (await listEventBanners()).filter((banner) =>
      isBannerActiveNow(banner),
    );
  } catch (error) {
    console.error("Error fetching event sale image URL:", error);
  }

  const featuredBanner = banners[0];
  if (!featuredBanner) return null;

  const description =
    "description" in featuredBanner ? featuredBanner.description?.trim() : "";
  const hasDestination = Boolean(
    featuredBanner.url &&
      featuredBanner.url.trim() !== "" &&
      featuredBanner.url.trim() !== "#",
  );

  const bannerContent = (
    <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9] lg:aspect-[16/5]">
      <BannerMedia
        src={featuredBanner.imageUrl}
        alt={
          featuredBanner.altText || featuredBanner.title || "Exclusive Deal"
        }
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 94vw, 1216px"
        containThreshold={1.25}
        imageClassName="transition-transform duration-500 ease-out group-hover/event:scale-[1.02] motion-reduce:transition-none"
      />
      {(featuredBanner.title || description || hasDestination) && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-layout p-card">
            <div className="max-w-2xl">
              {featuredBanner.title && (
                <p className="font-heading text-lg font-bold leading-tight text-white drop-shadow-sm sm:text-xl">
                  {featuredBanner.title}
                </p>
              )}
              {description && (
                <p className="mt-1 line-clamp-2 text-sm text-white/90">
                  {description}
                </p>
              )}
            </div>
            {hasDestination && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 shadow-sm transition-transform duration-200 group-hover/event:translate-x-0.5">
                <span>View offer</span>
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
    <div className="group/event relative w-full overflow-hidden rounded-2xl border border-border/70 bg-card shadow-md ring-1 ring-black/5 dark:ring-white/10">
      {hasDestination ? (
        <Link
          href={featuredBanner.url!}
          className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
          {bannerContent}
        </Link>
      ) : (
        bannerContent
      )}
    </div>
  );
};

export default EventSale;
