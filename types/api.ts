import type { components } from "./api.d";

export type CursorPage<T> = {
  next: string | null;
  previous: string | null;
  results: T[];
};

export type BackendUser = components["schemas"]["UserProfile"];
export type ApiErrorPayload = components["schemas"]["ApiError"];
