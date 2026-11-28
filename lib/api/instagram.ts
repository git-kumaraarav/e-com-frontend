import "server-only";

import apiFetch, { unwrap } from "@/components/utils/apiFetch";
import type { BackendResponseFormat, InstagramPost } from "@/types/backend";

export const listInstagramFeed = async (): Promise<InstagramPost[]> =>
  unwrap(
    await apiFetch<InstagramPost[] | BackendResponseFormat<InstagramPost[]>>(
      "/api/instagram-feed/",
      { auth: "none" },
    ),
  );

export const getInstagramPost = async (
  id: string | number,
): Promise<InstagramPost> =>
  unwrap(
    await apiFetch<InstagramPost | BackendResponseFormat<InstagramPost>>(
      `/api/instagram-feed/${id}/`,
      { auth: "none" },
    ),
  );

export const syncInstagramFeed = async (): Promise<{ saved_count: number }> =>
  unwrap(
    await apiFetch<
      { saved_count: number } | BackendResponseFormat<{ saved_count: number }>
    >("/api/instagram-feed/sync/", {
      method: "POST",
      auth: "required",
    }),
  );
