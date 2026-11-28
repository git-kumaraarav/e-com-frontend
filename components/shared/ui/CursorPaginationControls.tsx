import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { buildCursorPageHref } from "@/lib/pagination";

type CursorPaginationControlsProps = {
  pathname: string;
  previous: string | null;
  next: string | null;
  extraParams?: Record<string, string | undefined>;
};

export function CursorPaginationControls({
  pathname,
  previous,
  next,
  extraParams,
}: CursorPaginationControlsProps) {
  const prevHref = buildCursorPageHref(pathname, previous, extraParams);
  const nextHref = buildCursorPageHref(pathname, next, extraParams);

  if (!prevHref && !nextHref) return null;

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-between gap-4 border-t border-border pt-6"
    >
      {prevHref ? (
        <Link
          href={prevHref}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-card px-4 text-sm font-medium shadow-sm transition-colors hover:bg-muted"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="size-3.5" aria-hidden="true" />
          Previous
        </Link>
      ) : (
        <span className="inline-flex h-9 items-center gap-2 rounded-md border border-input/50 px-4 text-sm font-medium text-muted-foreground opacity-50">
          <FontAwesomeIcon icon={faChevronLeft} className="size-3.5" aria-hidden="true" />
          Previous
        </span>
      )}

      {nextHref ? (
        <Link
          href={nextHref}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-input bg-card px-4 text-sm font-medium shadow-sm transition-colors hover:bg-muted"
        >
          Next
          <FontAwesomeIcon icon={faChevronRight} className="size-3.5" aria-hidden="true" />
        </Link>
      ) : (
        <span className="inline-flex h-9 items-center gap-2 rounded-md border border-input/50 px-4 text-sm font-medium text-muted-foreground opacity-50">
          Next
          <FontAwesomeIcon icon={faChevronRight} className="size-3.5" aria-hidden="true" />
        </span>
      )}
    </nav>
  );
}
