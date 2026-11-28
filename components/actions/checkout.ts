"use server";

import { revalidatePath } from "next/cache";
import { initiateCheckout, verifyCheckoutPayment } from "@/lib/api";
import { getUserErrorMessage } from "@/lib/errors";
import type { CheckoutVerifyPayload, Order } from "@/types/backend";

export async function initiateCheckoutAction(addressId: number): Promise<{
  ok: boolean;
  order?: Order;
  razorpayKey?: string;
  error?: string;
}> {
  if (!Number.isFinite(addressId) || addressId <= 0) {
    return { ok: false, error: "Please select a valid shipping address." };
  }

  try {
    const order = await initiateCheckout(addressId);
    const razorpayKey =
      order.razorpay_key ??
      order.key ??
      process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ??
      "";
    revalidatePath("/u/orders-and-returns");
    revalidatePath("/u/cart");
    return { ok: true, order, razorpayKey };
  } catch (error) {
    console.error("Checkout initiation failed:", error);
    return {
      ok: false,
      error: getUserErrorMessage(error, "Unable to initiate checkout."),
    };
  }
}

export async function verifyCheckoutPaymentAction(
  payload: CheckoutVerifyPayload,
): Promise<{
  ok: boolean;
  order?: Order;
  error?: string;
}> {
  if (
    !payload.order_id ||
    !payload.razorpay_payment_id ||
    !payload.razorpay_signature
  ) {
    return { ok: false, error: "Missing payment verification details." };
  }

  try {
    const order = await verifyCheckoutPayment(payload);
    revalidatePath("/u/orders-and-returns");
    revalidatePath(`/u/orders-and-returns/${payload.order_id}`);
    return { ok: true, order };
  } catch (error) {
    console.error("Payment verification failed:", error);
    return {
      ok: false,
      error: getUserErrorMessage(error, "Unable to verify payment."),
    };
  }
}
