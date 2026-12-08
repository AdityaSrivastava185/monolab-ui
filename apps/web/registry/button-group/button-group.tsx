import * as React from "react";

export type ButtonGroupOrientation = "horizontal" | "vertical";

/**
 * A container that groups related buttons together with consistent styling.
 * Standalone by design: paste this file anywhere and it works.
 *
 * Children keep their own borders; the group squares off the inner corners
 * and lifts the focused child above its siblings. Buttons with variant
 * "outline" join seamlessly — for filled variants a ButtonGroupSeparator
 * between buttons is recommended.
 */
export function ButtonGroup({
  orientation = "horizontal",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { orientation?: ButtonGroupOrientation }) {
  return (
    <div
      role="group"
      data-orientation={orientation}
      className={
        orientation === "horizontal"
          ? `flex w-fit items-stretch [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none [&>*:focus-visible]:relative [&>*:focus-visible]:z-10 ${className ?? ""}`
          : `flex w-fit flex-col items-stretch [&>*:not(:first-child)]:rounded-t-none [&>*:not(:last-child)]:rounded-b-none [&>*:focus-visible]:relative [&>*:focus-visible]:z-10 ${className ?? ""}`
      }
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Visually divides buttons within a group. Adapts to the group's
 * orientation automatically.
 */
export function ButtonGroupSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={
        "bg-[oklch(1_0_0/10%)] group-data-[orientation=horizontal]:w-px group-data-[orientation=horizontal]:self-stretch group-data-[orientation=vertical]:h-px group-data-[orientation=vertical]:self-center group-data-[orientation=vertical]:w-auto " +
        (className ?? "")
      }
      {...props}
    />
  );
}

/**
 * Displays text or a label inside a button group, e.g. next to an input.
 */
export function ButtonGroupText({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={
        "flex h-9 items-center gap-2 rounded-[0.625rem] border border-[oklch(1_0_0/10%)] bg-[oklch(0.274_0.006_286.033)] px-3 text-sm font-medium text-[oklch(0.985_0_0)] " +
        (className ?? "")
      }
      {...props}
    >
      {children}
    </div>
  );
}
