// To add a component: create registry/ui/<name>.tsx + add an entry here + an MDX doc
// in content/docs/components/<slug>.mdx. The sidebar, listing and detail pages pick it up.

export interface PropRow {
  name: string;
  type: string;
  default: string;
  description: string;
}

export interface Variant {
  name: string;
  code: string;
  props: PropRow[];
}

export interface RegistryEntry {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  whenToUse: string[];
  features: string[];
  variants: Variant[];
}

const BUTTON_SOLID_CODE = `import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const sizeClasses = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-7 text-base",
};

// Solid is the primary action — one per view.
const Spinner = () => (
  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ size = "md", loading, leftIcon, rightIcon, className = "", children, disabled, ...props }, ref) => {
    const isDisabled = disabled || loading;
    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={[
          "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors",
          "bg-orange-600 text-white hover:bg-orange-500",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2",
          sizeClasses[size],
          isDisabled ? "cursor-not-allowed opacity-50" : "",
          className,
        ].join(" ")}
        {...props}
      >
        {loading ? <Spinner /> : leftIcon}
        {children}
        {!loading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
`;

const BUTTON_OUTLINE_CODE = `import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const sizeClasses = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-7 text-base",
};

// Outline emphasis — secondary actions next to a solid primary.
const Spinner = () => (
  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ size = "md", loading, leftIcon, rightIcon, className = "", children, disabled, ...props }, ref) => {
    const isDisabled = disabled || loading;
    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={[
          "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors",
          "border border-zinc-700 bg-transparent text-white hover:bg-zinc-900",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2",
          sizeClasses[size],
          isDisabled ? "cursor-not-allowed opacity-50" : "",
          className,
        ].join(" ")}
        {...props}
      >
        {loading ? <Spinner /> : leftIcon}
        {children}
        {!loading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
`;

const BUTTON_GHOST_CODE = `import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const sizeClasses = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-7 text-base",
};

// Ghost emphasis — lowest emphasis, for toolbars and table rows.
const Spinner = () => (
  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
);

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ size = "md", loading, leftIcon, rightIcon, className = "", children, disabled, ...props }, ref) => {
    const isDisabled = disabled || loading;
    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={[
          "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors",
          "bg-transparent text-zinc-400 hover:bg-zinc-900 hover:text-white",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2",
          sizeClasses[size],
          isDisabled ? "cursor-not-allowed opacity-50" : "",
          className,
        ].join(" ")}
        {...props}
      >
        {loading ? <Spinner /> : leftIcon}
        {children}
        {!loading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
`;

const BUTTON_PROPS: PropRow[] = [
  {
    name: "variant",
    type: '"solid" | "outline" | "ghost"',
    default: '"solid"',
    description: "Visual emphasis of the action.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    default: '"md"',
    description: "Height and horizontal padding preset.",
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description: "Native disabled state, dims the button and blocks events.",
  },
  {
    name: "loading",
    type: "boolean",
    default: "false",
    description: "Swaps content for a spinner and sets aria-busy.",
  },
  {
    name: "leftIcon",
    type: "React.ReactNode",
    default: "—",
    description: "Icon rendered before the label; hidden while loading.",
  },
  {
    name: "rightIcon",
    type: "React.ReactNode",
    default: "—",
    description: "Icon rendered after the label; hidden while loading.",
  },
];

export const registry: Record<string, RegistryEntry> = {
  button: {
    slug: "button",
    title: "Button",
    description: "Primary, outline, and ghost actions with a built-in loading state.",
    tags: ["TYPED", "ACCESSIBLE", "3 VARIANTS", "DARK MODE"],
    whenToUse: [
      "Form submits — the final action of any form should be a solid button.",
      "Primary actions and CTAs — one per view, so the eye lands on the main action first.",
      "Confirmations — destructive or irreversible flows get a single, unmistakable confirm button.",
    ],
    features: [
      "Three emphasis levels — Solid, Outline and Ghost share one API.",
      "Built-in loading and disabled states with correct aria-busy semantics.",
      "Left and right icon slots that collapse cleanly while loading.",
      "Keyboard and screen-reader accessible — a native <button> with a visible focus ring.",
    ],
    variants: [
      { name: "Solid", code: BUTTON_SOLID_CODE, props: BUTTON_PROPS },
      { name: "Outline", code: BUTTON_OUTLINE_CODE, props: BUTTON_PROPS },
      { name: "Ghost", code: BUTTON_GHOST_CODE, props: BUTTON_PROPS },
    ],
  },
};
