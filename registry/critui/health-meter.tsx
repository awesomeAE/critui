import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const percent = (value: number, max: number) =>
  max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

export function HealthMeter({
  value,
  max,
  shield,
  shieldMax,
  className,
  ...props
}: ComponentProps<"div"> & {
  value: number;
  max: number;
  shield?: number;
  shieldMax?: number;
}) {
  const health = percent(value, max);
  const hasShield = shield !== undefined && shieldMax !== undefined;
  const bar = "h-full [background-image:var(--crit-fill,none)] transition-[width] duration-300 ease-out motion-reduce:transition-none";
  const track =
    "overflow-hidden rounded-[var(--crit-radius,var(--radius-sm))] border-[length:var(--crit-border,1px)] shadow-[var(--crit-shadow,0_0_#0000)] border-border bg-muted [transform:skewX(var(--crit-skew,0deg))]";

  return (
    <div className={cn("grid w-48 gap-1", className)} {...props}>
      {hasShield && (
        <div
          role="meter"
          aria-label="Shield"
          aria-valuemin={0}
          aria-valuemax={shieldMax}
          aria-valuenow={shield}
          className={cn(track, "h-[calc(var(--crit-bar,0.5rem)*0.75)]")}
        >
          <div className={cn(bar, "bg-primary")} style={{ width: `${percent(shield, shieldMax)}%` }} />
        </div>
      )}
      <div
        role="meter"
        aria-label="Health"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        className={cn(track, "h-[calc(var(--crit-bar,0.5rem)*1.5)]")}
      >
        <div
          className={cn(
            bar,
            health <= 25 ? "bg-destructive" : health <= 50 ? "bg-warning" : "bg-success",
          )}
          style={{ width: `${health}%` }}
        />
      </div>
      <div className="flex justify-between font-[family-name:var(--crit-font,var(--font-mono))] [font-style:var(--crit-italic,normal)] text-xs tabular-nums">
        <span className="font-semibold">
          {value}
          <span className="text-muted-foreground"> / {max}</span>
        </span>
        {hasShield && <span className="text-primary">+{shield}</span>}
      </div>
    </div>
  );
}
