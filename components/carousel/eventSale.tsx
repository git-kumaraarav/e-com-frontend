import Image from "next/image";
import Link from "next/link";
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

  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-muted shadow-sm">
      <Link href={featuredBanner.url ?? "#"} className="block">
        <Image
          src={featuredBanner.imageUrl}
          alt={
            featuredBanner.altText || featuredBanner.title || "Exclusive Deal"
          }
          className="aspect-video w-full object-cover"
          height={100}
          width={600}
        />
        {(featuredBanner.title ||
          ("description" in featuredBanner && featuredBanner.description)) && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent p-4 text-white">
            {featuredBanner.title && (
              <p className="font-heading text-lg font-semibold leading-tight">
                {featuredBanner.title}
              </p>
            )}
            {"description" in featuredBanner && featuredBanner.description && (
              <p className="mt-1 line-clamp-2 text-sm text-white/90">
                {featuredBanner.description}
              </p>
            )}
          </div>
        )}
      </Link>
    </div>
  );
};
export default EventSale;
