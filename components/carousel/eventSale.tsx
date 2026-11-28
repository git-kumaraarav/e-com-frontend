import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faBolt } from "@fortawesome/free-solid-svg-icons";
import type { Banner } from "@/types/backend";
import { EventSaleImageUrl } from "@/lib/api";

const EventSale = async () => {
  let banner: Banner[] = [];

  try {
    banner = await EventSaleImageUrl();
  } catch (error) {
    console.error("Error fetching event sale image URL:", error);
  }

  if (banner.length === 0) return null;

  const activeBanner = banner[0];

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm transition-shadow hover:shadow-md">
      <Link
        href={activeBanner.url}
        className="relative block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src={activeBanner.imageUrl}
          alt={activeBanner.altText || activeBanner.title || "Exclusive Deal"}
          className="aspect-[21/7] max-h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          height={260}
          width={1000}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent"
        />
        <div className="absolute inset-y-0 left-0 flex flex-col justify-between p-4 sm:p-6">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-sm">
            <FontAwesomeIcon icon={faBolt} className="size-3" aria-hidden="true" />
            Featured event
          </span>

          <div className="max-w-md space-y-1 text-white">
            {activeBanner.title && (
              <p className="font-heading text-lg font-semibold sm:text-2xl">
                {activeBanner.title}
              </p>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/90 sm:text-sm">
              Explore offer
              <FontAwesomeIcon
                icon={faArrowRight}
                className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default EventSale;
