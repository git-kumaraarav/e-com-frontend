import "server-only";

import apiFetch, { unwrap } from "@/components/utils/apiFetch";
import { normalizeSizeVariant } from "@/lib/product";
import type {
  BackendResponseFormat,
  SizeVariant,
  SizeVariantPayload,
} from "@/types/backend";

export async function listSizeVariants(): Promise<SizeVariant[]> {
  const response = await apiFetch<
    SizeVariantPayload[] | BackendResponseFormat<SizeVariantPayload[]>
  >("/api/size-variants/", { auth: "none" });
  return unwrap(response).map(normalizeSizeVariant);
}

export async function getSizeVariant(id: string | number): Promise<SizeVariant> {
  const response = await apiFetch<
    SizeVariantPayload | BackendResponseFormat<SizeVariantPayload>
  >(`/api/size-variants/${id}/`, { auth: "none" });
  return normalizeSizeVariant(unwrap(response));
}
