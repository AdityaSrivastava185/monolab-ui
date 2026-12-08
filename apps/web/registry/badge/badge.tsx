import * as React from "react";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "ghost";

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  default:
    "bg-[oklch(0.92_0.004_285.885)] text-[oklch(0.21_0.006_285.885)]",
  secondary:
    "bg-[oklch(0.274_0.006_286.033)] text-[oklch(0.985_0_0)]",
  destructive:
    "bg-[oklch(0.704_0.191_22.216)] text-[oklch(0.985_0_0)]",
  outline:
    "border border-[oklch(1_0_0/15%)] text-[oklch(0.985_0_0)]",
  ghost: "text-[oklch(0.985_0_0)]",
};

/**
 * Class helper — use it to style any element (e.g. an `<a>` link) as a badge.
 */
export function badgeVariants({
  variant = "default",
  className = "",
}: {
  variant?: BadgeVariant;
  className?: string;
} = {}) {
  return [
    "inline-flex w-fit items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-medium",
    VARIANT_STYLES[variant],
    className,
  ].join(" ");
}

export interface BadgeProps extends React.ComponentProps<"span"> {
  variant?: BadgeVariant;
  /** Icon rendered before the label. */
  iconStart?: React.ReactNode;
  /** Icon rendered after the label. */
  iconEnd?: React.ReactNode;
}

/**
 * Displays a badge or a component that looks like a badge.
 * Standalone by design: paste this file anywhere and it works.
 */
export function Badge({
  variant = "default",
  iconStart,
  iconEnd,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={badgeVariants({ variant, className })} {...props}>
      {iconStart && (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {iconStart}
        </span>
      )}
      {children}
      {iconEnd && (
        <span aria-hidden="true" className="inline-flex shrink-0">
          {iconEnd}
        </span>
      )}
    </span>
  );
}

Badge.displayName = "Badge";
export default Badge;
