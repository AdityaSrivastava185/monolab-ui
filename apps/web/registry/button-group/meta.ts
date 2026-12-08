import type { ComponentMeta, PropRow } from "../types";

const BUTTON_GROUP_PROPS: PropRow[] = [
  {
    name: "orientation",
    type: '"horizontal" | "vertical"',
    default: '"horizontal"',
    description:
      "Layout direction of the group. Also squares the correct corners of the children.",
  },
  {
    name: "className",
    type: "string",
    default: "—",
    description: "Extra classes for the container.",
  },
  {
    name: "aria-label",
    type: "string",
    default: "—",
    description:
      'Recommended — the container has role="group", so label it for screen readers.',
  },
];

export const buttonGroupMeta: ComponentMeta = {
  slug: "button-group",
  title: "Button Group",
  description:
    "A container that groups related buttons together with consistent styling.",
  tags: ["TYPED", "ACCESSIBLE", "SINGLE FILE", "DARK MODE"],
  whenToUse: [
    "Related actions that belong together — pagination, zoom controls, play/pause/stop.",
    "Split actions — a primary button and a secondary option sharing one edge.",
    "Input + action pairs — a text field with a submit or search button attached.",
  ],
  features: [
    "Standalone single file — paste it into any React + Tailwind project and it works, no other imports.",
    "Horizontal and vertical orientation, with inner corners squared automatically.",
    "Separator that adapts to the group orientation, plus a text/label block for input pairs.",
    "Accessible grouping — role=group container, focus lifted above siblings while tabbing.",
  ],
  variants: [
    {
      slug: "basic",
      name: "Basic",
      file: "button-group.tsx",
      description: "Outline buttons joined into a single control.",
      props: BUTTON_GROUP_PROPS,
    },
    {
      slug: "orientation",
      name: "Orientation",
      file: "button-group.tsx",
      description: 'Set orientation="vertical" to stack the buttons.',
      props: BUTTON_GROUP_PROPS,
    },
    {
      slug: "separator",
      name: "Separator",
      file: "button-group.tsx",
      description:
        "Filled variants need a separator between buttons for visual hierarchy.",
      props: BUTTON_GROUP_PROPS,
    },
    {
      slug: "text",
      name: "With Text",
      file: "button-group.tsx",
      description:
        "Use ButtonGroupText for a label attached to a button or input.",
      props: BUTTON_GROUP_PROPS,
    },
  ],
};
