import type { ComponentMeta, PropRow } from "../types";

const BADGE_PROPS: PropRow[] = [
  {
    name: "variant",
    type: '"default" | "secondary" | "destructive" | "outline" | "ghost"',
    default: '"default"',
    description: "Visual treatment of the badge.",
  },
  {
    name: "iconStart",
    type: "React.ReactNode",
    default: "—",
    description: "Icon rendered before the label.",
  },
  {
    name: "iconEnd",
    type: "React.ReactNode",
    default: "—",
    description: "Icon rendered after the label.",
  },
  {
    name: "className",
    type: "string",
    default: "—",
    description: "Extra classes for the badge.",
  },
];

export const badgeMeta: ComponentMeta = {
  slug: "badge",
  title: "Badge",
  description: "Displays a badge or a component that looks like a badge.",
  tags: ["TYPED", "SINGLE FILE", "DARK MODE"],
  whenToUse: [
    "Status labels — draft, published, verified, deprecated.",
    "Counts and metadata next to titles, tabs and list rows.",
    "Highlighting state changes inline without stealing focus like an alert would.",
  ],
  features: [
    "Standalone single file — paste it into any React + Tailwind project and it works, no other imports.",
    "Five variants — default, secondary, destructive, outline and ghost — from one prop.",
    "Icon slots on both sides with correct spacing, hidden from assistive tech.",
    "badgeVariants helper to style links or custom elements as badges.",
  ],
  variants: [
    {
      slug: "default",
      name: "Variants",
      file: "badge.tsx",
      description:
        "All five variants side by side — default, secondary, destructive, outline and ghost.",
      props: BADGE_PROPS,
    },
    {
      slug: "with-icon",
      name: "With Icon",
      file: "badge.tsx",
      description: "Render icons inside the badge on either side of the label.",
      props: BADGE_PROPS,
    },
    {
      slug: "with-spinner",
      name: "With Spinner",
      file: "badge.tsx",
      description:
        "Render a spinner inside the badge for pending states like deleting or generating.",
      props: BADGE_PROPS,
    },
  ],
};
