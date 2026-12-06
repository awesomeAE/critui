import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function XpBar({
  value,
  max,
  level,
  className,
  ...props
}: ComponentProps<"div"> & { value: number; max: number; level?: number }) {
  const percent = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  const text = `${value.toLocaleString("en-US")} / ${max.toLocaleString("en-US")} XP`;

  return (
    <div className={cn("grid gap-1.5", className)} {...props}>
      <div className="flex items-baseline justify-between font-mono text-xs uppercase">
        {level !== undefined && (
          <span className="font-semibold tracking-wide text-foreground">
            Lvl {level}
          </span>
        )}
        <span className="ml-auto text-muted-foreground tabular-nums">{text}</span>
      </div>
      <div
        role="progressbar"
        aria-label="Experience"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={text}
        className="h-2 overflow-hidden rounded-sm border border-border bg-muted"
      >
        <div
          className="h-full bg-primary transition-[width] duration-700 ease-out motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
