"use server";

import { cn } from "@/lib/utils";
import type { Banner } from "@/types/backend";
import { listBanners } from "@/lib/api";
import HeroCarousel from "@/components/carousel/heroCarousel";
import EventSale from "@/components/carousel/eventSale";
import { RevealSection } from "@/components/home/ui/MotionPrimitives";

const Hero = async ({ className }: { className?: string }) => {
  let banners: Banner[] = [];

  try {
    banners = await listBanners();
  } catch (error) {
    console.error("Unable to load sale banners:", error);
  }

  return (
    <RevealSection>
      <section
        aria-label="Storefront showcase"
        className={cn(
          "hero-ambient-surface relative overflow-hidden rounded-3xl border border-border p-4 shadow-md sm:p-6 lg:p-8",
          className,
        )}
      >
        <div
          aria-hidden="true"
          className="pattern-dots pointer-events-none absolute inset-0 opacity-75"
        />
        <div
          aria-hidden="true"
          className="shape-blob-a animate-float-slow pointer-events-none absolute -left-12 -top-12 size-44 border border-border/60 bg-[color-mix(in_oklab,var(--primary)_10%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="shape-blob-b animate-float-slow pointer-events-none absolute -bottom-14 -right-10 size-52 border border-border/60 bg-[color-mix(in_oklab,var(--primary)_12%,transparent)]"
        />

        <div className="relative z-10 flex w-full flex-col gap-6">
          <HeroCarousel banners={banners} />
          <EventSale />
        </div>
      </section>
    </RevealSection>
  );
};

export default Hero;
