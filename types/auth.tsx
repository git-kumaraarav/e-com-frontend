import type { components } from "./api.d";
import type { CartItem, WishlistItem } from "./backend";

export type LoginTokenResponse = components["schemas"]["LoginTokenResponse"];
export type OAuthTokenResponse = components["schemas"]["OAuthTokenResponse"];
export type TokenRefreshResponse = components["schemas"]["TokenRefreshResponse"];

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
