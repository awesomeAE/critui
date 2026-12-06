import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function RankBadge({
  label,
  level,
  className,
  ...props
}: ComponentProps<"span"> & { label: string; level?: number }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-stretch overflow-hidden rounded-sm border border-border font-mono text-xs uppercase",
        className,
      )}
      {...props}
    >
      {level !== undefined && (
        <span className="flex items-center bg-primary px-1.5 font-semibold text-primary-foreground tabular-nums">
          <span className="sr-only">Level </span>
          {level}
        </span>
      )}
      <span className="flex items-center px-2 tracking-wide text-foreground">
        {label}
      </span>
    </span>
  );
}
