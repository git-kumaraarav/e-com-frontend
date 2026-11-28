import type { Address } from "@/types/backend";

/**
 * Inserts or updates an address at the top of the list, clearing `is_default`
 * on prior entries when the new address is marked as default.
 */
export function mergeCreatedAddress(
  addresses: Address[],
  created: Address,
): Address[] {
  const normalized = created.is_default
    ? addresses.map((item) => ({ ...item, is_default: false }))
    : addresses;
  return [created, ...normalized.filter((item) => item.id !== created.id)];
}

export function pickDefaultAddressId(addresses: Address[]): number | null {
  return (
    addresses.find((address) => address.is_default)?.id ??
    addresses[0]?.id ??
    null
  );
}
