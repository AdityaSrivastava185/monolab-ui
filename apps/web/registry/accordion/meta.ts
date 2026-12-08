import type { ComponentMeta, PropRow } from "../types";

const SHARED_PROPS: PropRow[] = [
  {
    name: "items",
    type: "AccordionItemData[]",
    default: "Built-in FAQ items",
    description:
      "Sections to render. Each item is { id, title, content } where content is any React node.",
  },
  {
    name: "className",
    type: "string",
    default: '""',
    description: "Extra classes for the root wrapper, e.g. max-w-xl.",
  },
];

const BASIC_PROPS: PropRow[] = [
  {
    name: "defaultOpenId",
    type: "string | null",
    default: "First item",
    description:
      "Id of the item open on mount. Pass null to start fully closed.",
  },
  ...SHARED_PROPS,
];

const MULTIPLE_PROPS: PropRow[] = [
  {
    name: "defaultOpenIds",
    type: "string[]",
    default: "[first item]",
    description: "Ids of the items open on mount.",
  },
  ...SHARED_PROPS,
];

export const accordionMeta: ComponentMeta = {
  slug: "accordion",
  title: "Accordion",
  description:
    "A vertically stacked set of interactive headings that each reveal a section of content.",
  tags: ["TYPED", "ACCESSIBLE", "SINGLE FILE", "DARK MODE"],
  whenToUse: [
    "FAQs and help sections — questions and answers that users scan one at a time.",
    "Settings panels — groups of optional details that should stay out of the way until needed.",
    "Long forms — progressive disclosure keeps the page short without hiding required fields behind links.",
  ],
  features: [
    "Standalone single file — paste it into any React + Tailwind project and it works, no other imports.",
    "Two behaviors out of the box: one section at a time (Basic) or many open at once (Multiple).",
    "Accessible by default — native buttons with aria-expanded, aria-controls and labelled content regions.",
    "Smooth height animation with a pure Tailwind grid transition, no measurement or extra dependencies.",
  ],
  variants: [
    {
      slug: "basic",
      name: "Basic",
      file: "accordion.tsx",
      description:
        "One section open at a time — opening a section closes the previous one. The first section is open by default.",
      props: BASIC_PROPS,
    },
    {
      slug: "multiple",
      name: "Multiple",
      file: "accordion-multiple.tsx",
      description:
        "Any number of sections can stay open at the same time. Each section toggles independently.",
      props: MULTIPLE_PROPS,
    },
  ],
};
