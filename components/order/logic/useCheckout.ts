"use client";

import { useState } from "react";
import { initiateCheckoutAction } from "@/components/actions/checkout";
import { useRazorpayPayment } from "@/components/order/logic/useRazorpayPayment";
import { useStore } from "@/lib/store";
import type { Address, Order } from "@/types/backend";

function pickDefaultAddressId(addresses: Address[]): number | null {
  const defaultAddr = addresses.find((address) => address.is_default);
  return defaultAddr?.id ?? addresses[0]?.id ?? null;
}

export function useCheckout(initialAddresses: Address[]) {
  const { cart, cartTotal, clearCart } = useStore();
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(() =>
    pickDefaultAddressId(initialAddresses),
  );
  const [showAddAddress, setShowAddAddress] = useState(
    initialAddresses.length === 0,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [razorpayKey, setRazorpayKey] = useState<string>("");
  const [fallbackAmountPaise, setFallbackAmountPaise] = useState<number>(0);

  const {
    paying,
    paymentError,
    verifiedOrder,
    startPayment,
  } = useRazorpayPayment((paidOrder) => {
    setCreatedOrder(paidOrder);
  });

  const activeOrder = verifiedOrder ?? createdOrder;

  const handleAddressCreated = (created: Address) => {
    setAddresses((prev) => {
      const normalized = created.is_default
        ? prev.map((item) => ({ ...item, is_default: false }))
        : prev;
      return [created, ...normalized.filter((item) => item.id !== created.id)];
    });
    setSelectedAddressId(created.id);
    setShowAddAddress(false);
    setError(null);
  };

  const submitCheckout = async () => {
    if (!selectedAddressId) {
      setError("Please select or add a shipping address before continuing.");
      return;
    }

    setError(null);
    setLoading(true);
    try {
      const result = await initiateCheckoutAction(selectedAddressId);
      if (!result.ok || !result.order) {
        setError(result.error ?? "Unable to initiate checkout.");
        return;
      }

      const key = result.razorpayKey ?? "";
      const cartAmountPaise = Math.round(cartTotal * 100);
      setCreatedOrder(result.order);
      setRazorpayKey(key);
      setFallbackAmountPaise(cartAmountPaise);
      clearCart();

      await startPayment(result.order, key, cartAmountPaise);
    } catch (err) {
      console.error("Checkout failed:", err);
      setError(
        err instanceof Error ? err.message : "Unable to initiate checkout.",
      );
    } finally {
      setLoading(false);
    }
  };

  const retryPayment = async () => {
    if (!createdOrder) return;
    await startPayment(createdOrder, razorpayKey, fallbackAmountPaise);
  };

  return {
    cart,
    cartTotal,
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    showAddAddress,
    setShowAddAddress,
    loading,
    paying,
    error: error ?? paymentError,
    activeOrder,
    handleAddressCreated,
    submitCheckout,
    retryPayment,
  };
}
