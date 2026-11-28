import { Badge } from "@/components/ui/badge";
import type { Address } from "@/types/backend";

export function AddressCard({
  address,
  selected,
  onSelect,
}: {
  address: Address;
  selected?: boolean;
  onSelect?: (id: number) => void;
}) {
  const content = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold">{address.name}</span>
        {address.is_default && <Badge>Default</Badge>}
      </div>
      <p className="mt-1 text-muted-foreground">{address.street}</p>
      <p className="text-muted-foreground">
        {address.city}, {address.state} {address.postal_code}
      </p>
      <p className="text-muted-foreground">{address.country}</p>
    </>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={() => onSelect(address.id)}
        aria-pressed={selected}
        className={`rounded-lg border p-4 text-left text-sm transition-colors ${
          selected
            ? "border-primary bg-primary/5 ring-1 ring-primary"
            : "border-border hover:bg-muted/40"
        }`}
      >
        {content}
      </button>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-muted/30 p-4 text-sm">
      {content}
    </div>
  );
}
