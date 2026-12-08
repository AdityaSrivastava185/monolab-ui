import type { ComponentMeta, PropRow } from "../types";

const ALERT_DIALOG_PROPS: PropRow[] = [
  {
    name: "trigger",
    type: "React.ReactNode",
    default: "—",
    description: "Content of the button that opens the dialog.",
  },
  {
    name: "title",
    type: "React.ReactNode",
    default: "Built-in sample",
    description: "Heading of the dialog.",
  },
  {
    name: "description",
    type: "React.ReactNode",
    default: "Built-in sample",
    description: "Body text below the title.",
  },
  {
    name: "icon",
    type: "React.ReactNode",
    default: "—",
    description: "Optional media (icon or image) shown above the title.",
  },
  {
    name: "actionLabel",
    type: "string",
    default: '"Continue"',
    description: "Label of the confirm button.",
  },
  {
    name: "cancelLabel",
    type: "string",
    default: '"Cancel"',
    description: "Label of the dismiss button.",
  },
  {
    name: "variant",
    type: '"default" | "destructive"',
    default: '"default"',
    description: "Visual treatment of the confirm button.",
  },
  {
    name: "size",
    type: '"default" | "sm"',
    default: '"default"',
    description: "Dialog width preset.",
  },
  {
    name: "onAction",
    type: "() => void",
    default: "—",
    description: "Called after the confirm button is pressed, before closing.",
  },
  {
    name: "onCancel",
    type: "() => void",
    default: "—",
    description:
      "Called when dismissed via cancel, Escape or the backdrop.",
  },
  {
    name: "open",
    type: "boolean",
    default: "—",
    description:
      "Controlled open state. Leave undefined for uncontrolled usage.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    default: "—",
    description: "Open-state change callback.",
  },
  {
    name: "className",
    type: "string",
    default: '""',
    description: "Extra classes for the dialog panel.",
  },
];

export const alertDialogMeta: ComponentMeta = {
  slug: "alert-dialog",
  title: "Alert Dialog",
  description:
    "A modal dialog that interrupts the user with important content and expects a response.",
  tags: ["TYPED", "ACCESSIBLE", "SINGLE FILE", "DARK MODE"],
  whenToUse: [
    "Destructive confirmations — deleting an account or resource that cannot be undone.",
    "Irreversible decisions that must interrupt the current task before it proceeds.",
    "Any flow where a regular inline confirmation is not loud enough to stop the user.",
  ],
  features: [
    "Standalone single file — paste it into any React + Tailwind project and it works, no dialog library needed.",
    "Accessible modal semantics — role=alertdialog, labelled title, described body, focus trap and focus restore.",
    "Escape, backdrop click and cancel all dismiss; page scroll locks while open.",
    "Controlled or uncontrolled usage, with size and destructive presets.",
  ],
  variants: [
    {
      slug: "basic",
      name: "Basic",
      file: "alert-dialog.tsx",
      description:
        "A basic alert dialog with a title, description, and cancel and continue buttons.",
      props: ALERT_DIALOG_PROPS,
    },
    {
      slug: "small",
      name: "Small",
      file: "alert-dialog.tsx",
      description:
        'Use size="sm" for a narrower dialog, optionally with an icon above the title.',
      props: ALERT_DIALOG_PROPS,
    },
    {
      slug: "destructive",
      name: "Destructive",
      file: "alert-dialog.tsx",
      description:
        'Use variant="destructive" when the confirm button performs an irreversible action.',
      props: ALERT_DIALOG_PROPS,
    },
  ],
};
