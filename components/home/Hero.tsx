"use server";
import { cn } from "@/lib/utils";
import { isBannerActiveNow } from "@/lib/banners";
import type { Banner } from "@/types/backend";
import { listBanners } from "@/lib/api";
import HeroCaroursel from "@/components/carousel/heroCarousel";
import EventSale from "@/components/carousel/eventSale";
import { Backlight } from "../ui/backlight";

const Hero = async ({ className }: { className?: string }) => {
  let banners: Banner[] = [];

  try {
    banners = (await listBanners()).filter((banner) =>
      isBannerActiveNow(banner),
    );
  } catch (error) {
    console.error("Unable to load sale banners:", error);
  }

  return (
    <section
      aria-label="Promotions"
      className={cn("flex w-full flex-col gap-section", className)}
    >
      {/* carousel */}
      {banners.length > 0 && (
        <Backlight blur={24}>
          <HeroCaroursel banners={banners} />
        </Backlight>
      )}

      {/* Exclusive Deals Images */}
      <EventSale />
    </section>
  );
};

export default Hero;
