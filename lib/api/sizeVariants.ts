import "server-only";

import apiFetch from "@/components/utils/apiFetch";
import { normalizeSizeVariant } from "@/lib/product";
import type { ApiSizeVariant, SizeVariant } from "@/types/backend";

export async function listSizeVariants(): Promise<SizeVariant[]> {
  const response = await apiFetch<ApiSizeVariant[]>("/api/size-variants/", {
    auth: "none",
  });
  return response.map(normalizeSizeVariant);
}
