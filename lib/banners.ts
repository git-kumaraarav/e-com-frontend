type BannerWindow = {
  is_active?: boolean;
  starts_at?: string | null;
  ends_at?: string | null;
};

/**
 * Returns true when a banner is active and within its optional `starts_at` / `ends_at` window.
 */
export function isBannerActiveNow(
  banner: BannerWindow,
  nowMs = Date.now(),
): boolean {
  if (banner.is_active === false) {
    return false;
  }

  if (banner.starts_at) {
    const startsMs = Date.parse(banner.starts_at);
    if (!Number.isNaN(startsMs) && nowMs < startsMs) {
      return false;
    }
  }

  if (banner.ends_at) {
    const endsMs = Date.parse(banner.ends_at);
    if (!Number.isNaN(endsMs) && nowMs > endsMs) {
      return false;
    }
  }

  return true;
}
