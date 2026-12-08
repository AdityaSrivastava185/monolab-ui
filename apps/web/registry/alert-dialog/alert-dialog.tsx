"use client";

import * as React from "react";

export interface AlertDialogProps {
  /** Content of the button that opens the dialog. */
  trigger: React.ReactNode;
  /** Optional media (icon or image) shown above the title. */
  icon?: React.ReactNode;
  /** Heading of the dialog. */
  title?: React.ReactNode;
  /** Body text below the title. */
  description?: React.ReactNode;
  /** Label of the dismiss button. */
  cancelLabel?: string;
  /** Label of the confirm button. */
  actionLabel?: string;
  /** Visual treatment of the confirm button. */
  variant?: "default" | "destructive";
  /** Dialog width preset. */
  size?: "default" | "sm";
  /** Called after the confirm button is pressed, before closing. */
  onAction?: () => void;
  /** Called when the dialog is dismissed via cancel, Escape or backdrop. */
  onCancel?: () => void;
  /** Controlled open state. Leave undefined for uncontrolled usage. */
  open?: boolean;
  /** Open-state change callback (both controlled and uncontrolled). */
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

const DEFAULT_TITLE = "Are you absolutely sure?";
const DEFAULT_DESCRIPTION =
  "This action cannot be undone. This will permanently delete your account from our servers.";

const TRIGGER_STYLES =
  "rounded-[0.625rem] border border-[oklch(1_0_0/10%)] bg-transparent px-4 py-2 text-sm font-medium text-[oklch(0.985_0_0)] transition-colors hover:bg-[oklch(1_0_0/5%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.705_0.015_285.938)]";

const ACTION_STYLES: Record<"default" | "destructive", string> = {
  default:
    "bg-[oklch(0.92_0.004_285.885)] text-[oklch(0.21_0.006_285.885)] hover:bg-[oklch(0.985_0_0)]",
  destructive:
    "bg-[oklch(0.704_0.191_22.216)] text-[oklch(0.985_0_0)] hover:bg-[oklch(0.704_0.191_22.216/85%)]",
};

/**
 * Modal dialog that interrupts the user with important content and expects a response.
 * Standalone by design: paste this file anywhere and it works.
 */
export function AlertDialog({
  trigger,
  icon,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  cancelLabel = "Cancel",
  actionLabel = "Continue",
  variant = "default",
  size = "default",
  onAction,
  onCancel,
  open: controlledOpen,
  onOpenChange,
  className = "",
}: AlertDialogProps) {
  const uid = React.useId();
  const [internalOpen, setInternalOpen] = React.useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  // Keep the overlay mounted briefly while it fades out.
  const [mounted, setMounted] = React.useState(isOpen);
  React.useEffect(() => {
    if (isOpen) {
      setMounted(true);
      return;
    }
    const timeout = setTimeout(() => setMounted(false), 150);
    return () => clearTimeout(timeout);
  }, [isOpen]);

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );

  const panelRef = React.useRef<HTMLDivElement>(null);

  // Focus the panel on open, restore focus to the trigger on close.
  React.useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    return () => previouslyFocused?.focus();
  }, [isOpen]);

  // Lock page scroll while open.
  React.useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      setOpen(false);
      onCancel?.();
      return;
    }
    if (event.key !== "Tab" || !panelRef.current) return;

    const focusables = panelRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <button
        type="button"
        className={TRIGGER_STYLES}
        onClick={() => setOpen(true)}
      >
        {trigger}
      </button>

      {mounted && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-opacity duration-150 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false);
              onCancel?.();
            }
          }}
        >
          <div
            ref={panelRef}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={`${uid}-title`}
            aria-describedby={
              description ? `${uid}-description` : undefined
            }
            tabIndex={-1}
            onKeyDown={handleKeyDown}
            className={`w-full rounded-[0.625rem] border border-[oklch(1_0_0/10%)] bg-[oklch(0.21_0.006_285.885)] text-[oklch(0.985_0_0)] shadow-2xl outline-none transition-all duration-150 ${
              size === "sm" ? "max-w-sm p-4" : "max-w-md p-6"
            } ${
              isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
            } ${className}`}
          >
            {icon && (
              <div
                aria-hidden="true"
                className="mb-3 text-[oklch(0.985_0_0)]"
              >
                {icon}
              </div>
            )}
            <h2
              id={`${uid}-title`}
              className={`font-semibold text-[oklch(0.985_0_0)] ${
                size === "sm" ? "text-base" : "text-lg"
              }`}
            >
              {title}
            </h2>
            {description !== null && description !== undefined && (
              <p
                id={`${uid}-description`}
                className={`mt-2 leading-6 text-[oklch(0.705_0.015_285.938)] ${
                  size === "sm" ? "text-[13px]" : "text-sm"
                }`}
              >
                {description}
              </p>
            )}
            <div
              className={`mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end ${
                size === "sm" ? "mt-4" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onCancel?.();
                }}
                className="rounded-[0.625rem] border border-[oklch(1_0_0/10%)] px-4 py-2 text-sm font-medium text-[oklch(0.985_0_0)] transition-colors hover:bg-[oklch(1_0_0/5%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.705_0.015_285.938)]"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => {
                  onAction?.();
                  setOpen(false);
                }}
                className={`rounded-[0.625rem] px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.705_0.015_285.938)] focus-visible:ring-offset-2 focus-visible:ring-offset-[oklch(0.21_0.006_285.885)] ${ACTION_STYLES[variant]}`}
              >
                {actionLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

AlertDialog.displayName = "AlertDialog";
export default AlertDialog;
