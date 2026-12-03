import "server-only";

import apiFetch from "@/components/utils/apiFetch";
import type { InstagramPost } from "@/types/backend";

export const listInstagramFeed = (): Promise<InstagramPost[]> =>
  apiFetch<InstagramPost[]>("/api/instagram-feed/", { auth: "none" });
