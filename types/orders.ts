import type { components } from "./api.d";

export type Address = components["schemas"]["Address"];
export type CreateAddressPayload = Omit<Address, "id">;

export type OrderItem = components["schemas"]["OrderItem"];
export type OrderDetail = components["schemas"]["OrderDetail"];
export type Checkout = components["schemas"]["Checkout"];
export type CheckoutVerifyPayload = components["schemas"]["PaymentVerification"];
export type PaymentVerificationResponse =
  components["schemas"]["PaymentVerificationResponse"];

export type Order = {
  id: string;
  remote_order_id?: string | null;
  remote_payment_id?: string | null;
  remote_payment_signature?: string | null;
  user?: number | string;
  status: string;
  is_paid: boolean;
  shipping_address: string | Partial<Address>;
  items: OrderItem[];
  amount?: number | string;
  total?: number | string;
  created_at: string;
  updated_at: string;
  razorpay_key?: string;
  key?: string;
};

export type OrderHistoryItem = Order;
