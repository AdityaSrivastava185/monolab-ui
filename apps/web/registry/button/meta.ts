import type { ComponentMeta, PropRow } from "../types";

const BUTTON_PROPS: PropRow[] = [
  {
    name: "variant",
    type: '"default" | "outline" | "ghost" | "destructive" | "secondary" | "link"',
    default: '"default"',
    description: "Visual treatment of the button.",
  },
  {
    name: "size",
    type: '"default" | "sm" | "lg" | "icon"',
    default: '"default"',
    description: "Height, padding and font preset. icon is a square icon button.",
  },
  {
    name: "loading",
    type: "boolean",
    default: "false",
    description:
      "Shows a spinner, sets aria-busy, disables the button and hides both icons.",
  },
  {
    name: "iconStart",
    type: "React.ReactNode",
    default: "—",
    description: "Icon rendered before the label; hidden while loading.",
  },
  {
    name: "iconEnd",
    type: "React.ReactNode",
    default: "—",
    description: "Icon rendered after the label; hidden while loading.",
  },
  {
    name: "className",
    type: "string",
    default: "—",
    description: "Extra classes, e.g. rounded-full for a pill button.",
  },
];

export const buttonMeta: ComponentMeta = {
  slug: "button",
  title: "Button",
  description: "Displays a button or a component that looks like a button.",
  tags: ["TYPED", "ACCESSIBLE", "SINGLE FILE", "DARK MODE"],
  whenToUse: [
    "Form submissions and primary actions — one solid button per view.",
    "Toolbar and secondary actions — outline, ghost or secondary variants.",
    "Destructive confirmations — pair with the Alert Dialog for irreversible flows.",
  ],
  features: [
    "Standalone single file — paste it into any React + Tailwind project and it works, no other imports.",
    "Six variants and four sizes, including a square icon-only size.",
    "Built-in loading state — spinner, aria-busy and disabled handling from one prop.",
    "buttonVariants helper to style links or custom elements as buttons.",
  ],
  variants: [
    {
      slug: "default",
      name: "Variants",
      file: "button.tsx",
      description:
        "All six variants side by side — default, secondary, destructive, outline, ghost and link.",
      props: BUTTON_PROPS,
    },
    {
      slug: "sizes",
      name: "Sizes",
      file: "button.tsx",
      description:
        'Four sizes via the size prop — sm, default, lg and the square icon size.',
      props: BUTTON_PROPS,
    },
    {
      slug: "with-icon",
      name: "With Icon",
      file: "button.tsx",
      description: "Icons before or after the label via the icon slots.",
      props: BUTTON_PROPS,
    },
    {
      slug: "loading",
      name: "Loading",
      file: "button.tsx",
      description:
        "Set loading to show a spinner and block interactions while an action is pending.",
      props: BUTTON_PROPS,
    },
  ],
};
