export type CursorPage<T> = {
  next: string | null;
  previous: string | null;
  results: T[];
};

export type BackendResponseFormat<T = unknown> = {
  status?: boolean;
  status_code?: number;
  statusCode?: number;
  timestamp?: string | null;
  data?: T;
  error?: unknown;
};

export type CursorPageResponse<T> =
  | CursorPage<T>
  | BackendResponseFormat<CursorPage<T>>;

export type BackendUser = {
  id?: number;
  username?: string;
  name?: string;
  email: string;
};
