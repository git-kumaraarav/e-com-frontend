import "server-only";

import apiFetch, { unwrap } from "@/components/utils/apiFetch";
import type { BackendResponseFormat, Banner } from "@/types/backend";

export const listBanners = async (): Promise<Banner[]> =>
  unwrap(
    await apiFetch<Banner[] | BackendResponseFormat<Banner[]>>("/api/banners/", {
      auth: "none",
    }),
  );

export const getBanner = async (id: string | number): Promise<Banner> =>
  unwrap(
    await apiFetch<Banner | BackendResponseFormat<Banner>>(
      `/api/banners/${id}/`,
      { auth: "none" },
    ),
  );

export const createBanner = async (body: FormData): Promise<Banner> =>
  unwrap(
    await apiFetch<Banner | BackendResponseFormat<Banner>>("/api/banners/", {
      method: "POST",
      body,
    }),
  );

export const updateBanner = async (
  id: string | number,
  body: Partial<Banner>,
): Promise<Banner> =>
  unwrap(
    await apiFetch<Banner | BackendResponseFormat<Banner>>(
      `/api/banners/${id}/`,
      {
        method: "PATCH",
        body: JSON.stringify(body),
      },
    ),
  );

export const deleteBanner = (id: string | number) =>
  apiFetch<void>(`/api/banners/${id}/`, { method: "DELETE" });

export const listEventBanners = async (): Promise<Banner[]> =>
  unwrap(
    await apiFetch<Banner[] | BackendResponseFormat<Banner[]>>(
      "/api/event-banners/",
      { auth: "none" },
    ),
  );

export const getEventBanner = async (id: string | number): Promise<Banner> =>
  unwrap(
    await apiFetch<Banner | BackendResponseFormat<Banner>>(
      `/api/event-banners/${id}/`,
      { auth: "none" },
    ),
  );

export const createEventBanner = async (
  body: FormData | Partial<Banner>,
): Promise<Banner> =>
  unwrap(
    await apiFetch<Banner | BackendResponseFormat<Banner>>(
      "/api/event-banners/",
      {
        method: "POST",
        body: body instanceof FormData ? body : JSON.stringify(body),
      },
    ),
  );

export const updateEventBanner = async (
  id: string | number,
  body: FormData | Partial<Banner>,
): Promise<Banner> =>
  unwrap(
    await apiFetch<Banner | BackendResponseFormat<Banner>>(
      `/api/event-banners/${id}/`,
      {
        method: "PATCH",
        body: body instanceof FormData ? body : JSON.stringify(body),
      },
    ),
  );

export const deleteEventBanner = (id: string | number) =>
  apiFetch<void>(`/api/event-banners/${id}/`, { method: "DELETE" });

export async function EventSaleImageUrl(): Promise<Banner[]> {
  return listEventBanners();
}
