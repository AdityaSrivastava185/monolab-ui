import * as React from "react";
import { CircleAlert, Info } from "lucide-react";

export interface AlertProps {
  /** Heading text of the alert. */
  title?: React.ReactNode;
  /** Body text or any React node below the title. */
  description?: React.ReactNode;
  /** Visual treatment. "destructive" adds role="alert" semantics. */
  variant?: "default" | "destructive";
  /** Icon before the text. Defaults to an Info / CircleAlert per variant. */
  icon?: React.ReactNode;
  /** Optional action element (e.g. a button), aligned to the top-right. */
  action?: React.ReactNode;
  className?: string;
}

const DEFAULT_TITLE = "Payment successful";
const DEFAULT_DESCRIPTION =
  "Your payment of $29.99 has been processed. A receipt has been sent to your email address.";

const VARIANT_STYLES: Record<"default" | "destructive", { container: string; heading: string; icon: string }> = {
  default: {
    container:
      "border-[oklch(1_0_0/10%)] bg-[oklch(0.21_0.006_285.885)] text-[oklch(0.985_0_0)]",
    heading: "text-[oklch(0.985_0_0)]",
    icon: "text-[oklch(0.985_0_0)]",
  },
  destructive: {
    container:
      "border-[oklch(0.704_0.191_22.216/30%)] bg-[oklch(0.21_0.006_285.885)] text-[oklch(0.704_0.191_22.216)]",
    heading: "text-[oklch(0.704_0.191_22.216)]",
    icon: "text-[oklch(0.704_0.191_22.216)]",
  },
};

/**
 * Callout for user attention.
 * Standalone by design: paste this file anywhere and it works.
 */
export function Alert({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  variant = "default",
  icon,
  action,
  className = "",
}: AlertProps) {
  const styles = VARIANT_STYLES[variant];
  const defaultIcon =
    variant === "destructive" ? <CircleAlert size={16} /> : <Info size={16} />;

  return (
    <div
      role={variant === "destructive" ? "alert" : "status"}
      className={`flex w-full gap-3 rounded-[0.625rem] border px-4 py-3.5 ${styles.container} ${className}`}
    >
      <span aria-hidden="true" className={`mt-0.5 shrink-0 ${styles.icon}`}>
        {icon ?? defaultIcon}
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <div className={`text-sm font-medium leading-5 ${styles.heading}`}>
          {title}
        </div>
        {description !== null && description !== undefined && (
          <div className="text-sm leading-6 text-[oklch(0.705_0.015_285.938)]">
            {description}
          </div>
        )}
      </div>
      {action && <div className="ms-auto shrink-0 self-start">{action}</div>}
    </div>
  );
}

Alert.displayName = "Alert";
export default Alert;
