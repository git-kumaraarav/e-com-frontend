import "server-only";

import apiFetch from "@/components/utils/apiFetch";
import { normalizeOrder } from "@/lib/order-utils";
import type { components } from "@/types/api.d";
import type {
  CheckoutVerifyPayload,
  Order,
  PaymentVerificationResponse,
} from "@/types/backend";

export async function initiateCheckout(addressId: number): Promise<Order> {
  const response = await apiFetch<components["schemas"]["Checkout"]>(
    "/api/u/checkout/",
    {
      method: "POST",
      body: JSON.stringify({ address: addressId }),
      auth: "required",
    },
  );
  return normalizeOrder(response);
}

export async function verifyCheckoutPayment(
  payload: CheckoutVerifyPayload,
): Promise<Order> {
  const response = await apiFetch<PaymentVerificationResponse>(
    "/api/u/checkout/verify/",
    {
      method: "POST",
      body: JSON.stringify(payload),
      auth: "required",
    },
  );
  return normalizeOrder(response.order);
}
