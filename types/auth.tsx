import type { BackendUser, CartItem, WishlistItem } from "./backend";

export type AuthFormErrors = {
  major?: string;
  name?: string;
  email?: string;
  password?: string;
  password_confirmation?: string;
  otp?: string;
};

export type AuthFormState = {
  errors: AuthFormErrors;
  registered?: boolean;
  email?: string;
  message?: string;
  user?: {
    name: string;
    email: string;
  };
  wishlist?: WishlistItem[];
  cart?: CartItem[];
};

export type OtpActionState = {
  errors: AuthFormErrors;
  verified?: boolean;
  sent?: boolean;
  reset?: boolean;
  email?: string;
  message?: string;
};

export type TokenResponse = {
  status?: boolean | string;
  status_code?: number;
  timestamp?: string | null;
  error?: unknown;
  data?: {
    accessToken: string;
    refreshToken: string;
    expires_at: string;
    user: BackendUser;
  };
};
