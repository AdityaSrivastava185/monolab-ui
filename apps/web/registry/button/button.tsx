import * as React from "react";

export type ButtonVariant =
  | "default"
  | "outline"
  | "ghost"
  | "destructive"
  | "secondary"
  | "link";

export type ButtonSize = "default" | "sm" | "lg" | "icon";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  default:
    "bg-[oklch(0.92_0.004_285.885)] text-[oklch(0.21_0.006_285.885)] hover:bg-[oklch(0.985_0_0)]",
  secondary:
    "bg-[oklch(0.274_0.006_286.033)] text-[oklch(0.985_0_0)] hover:bg-[oklch(0.274_0.006_286.033/70%)]",
  outline:
    "border border-[oklch(1_0_0/10%)] bg-transparent text-[oklch(0.985_0_0)] hover:bg-[oklch(1_0_0/5%)]",
  ghost:
    "text-[oklch(0.985_0_0)] hover:bg-[oklch(1_0_0/5%)]",
  destructive:
    "bg-[oklch(0.704_0.191_22.216)] text-[oklch(0.985_0_0)] hover:bg-[oklch(0.704_0.191_22.216/85%)]",
  link: "text-[oklch(0.92_0.004_285.885)] underline-offset-4 hover:underline",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  default: "h-9 gap-2 px-4 text-sm",
  sm: "h-8 gap-1.5 px-3 text-[13px]",
  lg: "h-10 gap-2 px-6 text-sm",
  icon: "size-9 p-0",
};

/**
 * Class helper — use it to style any element (e.g. an `<a>` link) as a button.
 */
export function buttonVariants({
  variant = "default",
  size = "default",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return [
    "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-[0.625rem] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.705_0.015_285.938)] focus-visible:ring-offset-2 focus-visible:ring-offset-[oklch(0.141_0.005_285.823)] disabled:pointer-events-none disabled:opacity-50",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className,
  ].join(" ");
}

export interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner, sets aria-busy and disables the button. */
  loading?: boolean;
  /** Icon rendered before the label; hidden while loading. */
  iconStart?: React.ReactNode;
  /** Icon rendered after the label; hidden while loading. */
  iconEnd?: React.ReactNode;
}

const Spinner = () => (
  <svg
    className="size-4 animate-spin"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
    />
  </svg>
);

/**
 * Displays a button or a component that looks like a button.
 * Standalone by design: paste this file anywhere and it works.
 */
export function Button({
  variant = "default",
  size = "default",
  loading = false,
  iconStart,
  iconEnd,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonVariants({ variant, size, className })}
      {...props}
    >
      {loading ? <Spinner /> : iconStart}
      {children}
      {!loading && iconEnd}
    </button>
  );
}

Button.displayName = "Button";
export default Button;
