"use client";

import { useCallback, useState } from "react";
import { verifyCheckoutPaymentAction } from "@/components/actions/checkout";
import { calculateOrderTotalPaise } from "@/lib/order-utils";
import { openRazorpayCheckout } from "@/lib/razorpay";
import { useStore } from "@/lib/store";
import companyInfo from "@/public/company_info.json";
import type { Order } from "@/types/backend";

export function useRazorpayPayment(onVerified?: (order: Order) => void) {
  const { user } = useStore();
  const [paying, setPaying] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [verifiedOrder, setVerifiedOrder] = useState<Order | null>(null);

  const startPayment = useCallback(
    async (
      order: Order,
      keyOverride?: string,
      fallbackAmountPaise?: number,
    ) => {
      setPaymentError(null);

      if (!order.remote_order_id) {
        setPaymentError(
          "This order does not have a Razorpay order reference yet.",
        );
        return false;
      }

      const key =
        keyOverride ||
        order.razorpay_key ||
        order.key ||
        process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ||
        "";

      if (!key) {
        setPaymentError(
          "Razorpay public key (NEXT_PUBLIC_RAZORPAY_KEY_ID) is not configured. Your order was created and can be paid once configured.",
        );
        return false;
      }

      const itemsPaise = calculateOrderTotalPaise(order.items);
      const amountPaise =
        itemsPaise > 0 ? itemsPaise : (fallbackAmountPaise ?? 0);

      setPaying(true);
      let completedCallback = false;

      const opened = await openRazorpayCheckout(
        {
          key,
          amount: amountPaise,
          currency: "INR",
          name: companyInfo.company_name,
          description: `Order ${order.id}`,
          order_id: order.remote_order_id,
          prefill: user
            ? {
                name: user.name ?? "",
                email: user.email,
              }
            : undefined,
          handler: async (response) => {
            completedCallback = true;
            try {
              const verification = await verifyCheckoutPaymentAction({
                order_id: order.id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              });

              if (!verification.ok || !verification.order) {
                setPaymentError(
                  verification.error ?? "Payment verification failed.",
                );
                return;
              }

              setVerifiedOrder(verification.order);
              onVerified?.(verification.order);
            } catch (err) {
              console.error("Payment verification error:", err);
              setPaymentError("Unable to verify payment right now.");
            } finally {
              setPaying(false);
            }
          },
          modal: {
            ondismiss: () => {
              if (!completedCallback) {
                setPaying(false);
                setPaymentError(
                  "Payment was cancelled before completion. You can retry payment anytime.",
                );
              }
            },
          },
        },
        (failureMessage) => {
          setPaying(false);
          setPaymentError(failureMessage);
        },
      );

      if (!opened) {
        setPaying(false);
        setPaymentError(
          "Unable to load Razorpay Checkout. Check your network connection and try again.",
        );
        return false;
      }

      return true;
    },
    [onVerified, user],
  );

  return {
    paying,
    paymentError,
    setPaymentError,
    verifiedOrder,
    startPayment,
  };
}
