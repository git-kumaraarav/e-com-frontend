"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export function ExpandableDescription({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const descriptionId = useId();
  const isExpandable = text.trim().length > 120;

  return (
    <div>
      <p
        id={descriptionId}
        className={cn(
          "whitespace-pre-line leading-7 text-muted-foreground",
          isExpandable && !expanded && "line-clamp-4",
        )}
      >
        {text}
      </p>
      {isExpandable && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={descriptionId}
          onClick={() => setExpanded((current) => !current)}
          className="mt-1 inline-flex min-h-11 items-center rounded-md pr-3 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
