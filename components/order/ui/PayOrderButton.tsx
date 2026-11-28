"use client";

import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCreditCard } from "@fortawesome/free-solid-svg-icons";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { useRazorpayPayment } from "@/components/order/logic/useRazorpayPayment";
import type { Order } from "@/types/backend";

export function PayOrderButton({
  order,
  razorpayKey,
}: {
  order: Order;
  razorpayKey?: string;
}) {
  const router = useRouter();
  const { paying, paymentError, startPayment } = useRazorpayPayment(() => {
    router.refresh();
  });

  if (order.is_paid || !order.remote_order_id) return null;

  return (
    <div className="space-y-3">
      {paymentError && <Alert variant="destructive">{paymentError}</Alert>}
      <Button
        type="button"
        disabled={paying}
        onClick={() => startPayment(order, razorpayKey)}
      >
        <FontAwesomeIcon
          icon={faCreditCard}
          className="size-4"
          aria-hidden="true"
        />
        {paying ? "Processing payment..." : "Complete payment"}
      </Button>
    </div>
  );
}
