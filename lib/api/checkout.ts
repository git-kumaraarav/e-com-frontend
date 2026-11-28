import "server-only";

import apiFetch, { unwrap } from "@/components/utils/apiFetch";
import { normalizeOrder } from "@/lib/order-utils";
import type {
  BackendResponseFormat,
  CheckoutPayload,
  CheckoutVerifyPayload,
  Order,
} from "@/types/backend";

export async function initiateCheckout(addressId: number): Promise<Order> {
  const payload: CheckoutPayload = { address: addressId };
  const response = await apiFetch<Order | BackendResponseFormat<Order>>(
    "/api/u/checkout/",
    {
      method: "POST",
      body: JSON.stringify(payload),
      auth: "required",
    },
  );
  return normalizeOrder(unwrap(response));
}

export async function verifyCheckoutPayment(
  payload: CheckoutVerifyPayload,
): Promise<Order> {
  const response = await apiFetch<Order | BackendResponseFormat<Order>>(
    "/api/u/checkout/verify/",
    {
      method: "POST",
      body: JSON.stringify(payload),
      auth: "required",
    },
  );
  return normalizeOrder(unwrap(response));
}
