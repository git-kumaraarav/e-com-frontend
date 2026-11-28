import "server-only";

import apiFetch, { unwrap } from "@/components/utils/apiFetch";
import type {
  Address,
  BackendResponseFormat,
  CreateAddressPayload,
  CursorPage,
} from "@/types/backend";

export const listAddresses = async (): Promise<Address[]> => {
  const data = unwrap(
    await apiFetch<
      | Address[]
      | CursorPage<Address>
      | BackendResponseFormat<Address[] | CursorPage<Address>>
    >("/api/u/addresses/", { auth: "required" }),
  );
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object" && Array.isArray(data.results)) {
    return data.results;
  }
  return [];
};

export const createAddress = async (
  payload: CreateAddressPayload,
): Promise<Address> =>
  unwrap(
    await apiFetch<Address | BackendResponseFormat<Address>>(
      "/api/u/addresses/",
      {
        method: "POST",
        body: JSON.stringify(payload),
        auth: "required",
      },
    ),
  );
