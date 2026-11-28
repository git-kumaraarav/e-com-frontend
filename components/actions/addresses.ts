"use server";

import { revalidatePath } from "next/cache";
import { createAddress, listAddresses } from "@/lib/api";
import { ApiError, getUserErrorMessage } from "@/lib/errors";
import type { Address } from "@/types/backend";

export type AddressFormState = {
  saved?: boolean;
  message?: string;
  address?: Address;
  errors: {
    major?: string;
    name?: string;
    street?: string;
    city?: string;
    state?: string;
    postal_code?: string;
    country?: string;
  };
};

export async function getAddressesAction(): Promise<{
  ok: boolean;
  addresses: Address[];
  error?: string;
}> {
  try {
    const addresses = await listAddresses();
    return { ok: true, addresses };
  } catch (error) {
    console.error("Failed to fetch addresses:", error);
    return {
      ok: false,
      addresses: [],
      error: getUserErrorMessage(error, "Unable to load saved addresses."),
    };
  }
}

export async function createAddressAction(
  _initialState: AddressFormState,
  formData: FormData,
): Promise<AddressFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const street = String(formData.get("street") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const state = String(formData.get("state") ?? "").trim();
  const postal_code = String(formData.get("postal_code") ?? "").trim();
  const country = String(formData.get("country") ?? "").trim();
  const is_default = formData.get("is_default") === "on";

  if (!name || !street || !city || !state || !postal_code || !country) {
    return {
      errors: {
        name: !name ? "Label / recipient name is required." : undefined,
        street: !street ? "Street address is required." : undefined,
        city: !city ? "City is required." : undefined,
        state: !state ? "State is required." : undefined,
        postal_code: !postal_code ? "Postal code is required." : undefined,
        country: !country ? "Country is required." : undefined,
      },
    };
  }

  try {
    const address = await createAddress({
      name,
      street,
      city,
      state,
      postal_code,
      country,
      is_default,
    });
    revalidatePath("/u/manage-account");
    revalidatePath("/checkout");
    return {
      saved: true,
      message: "Address saved.",
      address,
      errors: {},
    };
  } catch (error) {
    console.error("Failed to create address:", error);
    const fieldErrors = error instanceof ApiError ? error.fieldErrors : {};
    return {
      errors: {
        name: fieldErrors.name?.[0],
        street: fieldErrors.street?.[0],
        city: fieldErrors.city?.[0],
        state: fieldErrors.state?.[0],
        postal_code: fieldErrors.postal_code?.[0],
        country: fieldErrors.country?.[0],
        major: getUserErrorMessage(error, "Unable to save address."),
      },
    };
  }
}
