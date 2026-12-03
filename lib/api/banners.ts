import "server-only";

import apiFetch from "@/components/utils/apiFetch";
import type { CarouselBanner, EventSaleBanner } from "@/types/backend";

export const listBanners = (): Promise<CarouselBanner[]> =>
  apiFetch<CarouselBanner[]>("/api/banners/", { auth: "none" });

export const listEventBanners = (): Promise<EventSaleBanner[]> =>
  apiFetch<EventSaleBanner[]>("/api/event-banners/", { auth: "none" });
