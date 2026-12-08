import type { ComponentMeta, PropRow } from "../types";

const ALERT_PROPS: PropRow[] = [
  {
    name: "title",
    type: "React.ReactNode",
    default: "Built-in sample",
    description: "Heading text of the alert.",
  },
  {
    name: "description",
    type: "React.ReactNode",
    default: "Built-in sample",
    description: "Body content below the title. Omit for a title-only alert.",
  },
  {
    name: "variant",
    type: '"default" | "destructive"',
    default: '"default"',
    description:
      'Visual treatment. "destructive" colors the alert red and adds role="alert".',
  },
  {
    name: "icon",
    type: "React.ReactNode",
    default: "Info / CircleAlert",
    description: "Icon before the text. Pass your own to override the default.",
  },
  {
    name: "action",
    type: "React.ReactNode",
    default: "—",
    description: "Action element (e.g. a button) aligned to the top-right.",
  },
  {
    name: "className",
    type: "string",
    default: '""',
    description: "Extra classes for the container.",
  },
];

export const alertMeta: ComponentMeta = {
  slug: "alert",
  title: "Alert",
  description: "Displays a callout for user attention.",
  tags: ["TYPED", "ACCESSIBLE", "SINGLE FILE", "DARK MODE"],
  whenToUse: [
    "Confirmations and status — payment processed, changes saved, feature enabled.",
    "Destructive outcomes — failed payments and errors that must interrupt scanning.",
    "Contextual notes inside forms and settings, where a dialog would interrupt the flow.",
  ],
  features: [
    "Standalone single file — paste it into any React + Tailwind project and it works, no other imports.",
    "Default and destructive variants share one API and one file.",
    "Accessible semantics — role=status for informational alerts, role=alert for destructive ones.",
    "Icon and action slots with sensible defaults, so the pasted file renders a complete alert with zero props.",
  ],
  variants: [
    {
      slug: "default",
      name: "Default",
      file: "alert.tsx",
      description:
        "Informational callout with an icon, title and description. Announced politely via role=status.",
      props: ALERT_PROPS,
    },
    {
      slug: "destructive",
      name: "Destructive",
      file: "alert.tsx",
      description:
        'Pass variant="destructive" for errors and failed operations. Announced assertively via role=alert.',
      props: ALERT_PROPS,
    },
  ],
};
