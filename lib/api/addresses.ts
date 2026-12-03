import "server-only";

import apiFetch from "@/components/utils/apiFetch";
import type { Address, CreateAddressPayload } from "@/types/backend";

export const listAddresses = (): Promise<Address[]> =>
  apiFetch<Address[]>("/api/u/addresses/", { auth: "required" });

export const createAddress = (payload: CreateAddressPayload): Promise<Address> =>
  apiFetch<Address>("/api/u/addresses/", {
    method: "POST",
    body: JSON.stringify(payload),
    auth: "required",
  });
