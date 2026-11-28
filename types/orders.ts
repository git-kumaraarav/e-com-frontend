export type Address = {
  id: number;
  name: string;
  street: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
};

export type CreateAddressPayload = Omit<Address, "id">;

export type OrderLineItem = {
  id: number;
  product_name: string;
  product_size: string;
  unit_price: string | number;
  quantity: number;
  subtotal: string | number;
};

export type Order = {
  id: string;
  remote_order_id?: string | null;
  remote_payment_id?: string | null;
  remote_payment_signature?: string | null;
  user?: number | string;
  status: string;
  is_paid: boolean;
  shipping_address: string | Partial<Address>;
  items: OrderLineItem[];
  amount?: number | string;
  total?: number | string;
  created_at: string;
  updated_at: string;
  razorpay_key?: string;
  key?: string;
};

export type OrderHistoryItem = Order;

export type CheckoutPayload = {
  address: number;
};

export type CheckoutVerifyPayload = {
  order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

export type CheckoutResponse = Order;
