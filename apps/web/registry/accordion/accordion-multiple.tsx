"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItemData {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionMultipleProps {
  /** Accordion sections. Falls back to the built-in FAQ items below. */
  items?: AccordionItemData[];
  /** Ids of the items open on mount. Defaults to the first item. */
  defaultOpenIds?: string[];
  className?: string;
}

const DEFAULT_ITEMS: AccordionItemData[] = [
  {
    id: "notifications",
    title: "How do I manage my notifications?",
    content:
      "Open Settings and choose Notifications. You can enable email alerts for updates or push notifications for mobile devices.",
  },
  {
    id: "billing",
    title: "Can I change my billing plan later?",
    content:
      "Yes. You can upgrade or downgrade your plan at any time from the billing page, and the change applies from the next cycle.",
  },
  {
    id: "cancel",
    title: "How do I cancel my subscription?",
    content:
      "Go to the billing page, select your current plan and choose Cancel. Your access stays active until the end of the paid period.",
  },
];

/**
 * Multiple accordion — any number of sections can stay open at once.
 * Standalone by design: paste this file anywhere and it works.
 */
export function AccordionMultiple({
  items = DEFAULT_ITEMS,
  defaultOpenIds,
  className = "",
}: AccordionMultipleProps) {
  const uid = React.useId();
  const [openIds, setOpenIds] = React.useState<Set<string>>(
    () =>
      new Set(
        defaultOpenIds === undefined && items[0]
          ? [items[0].id]
          : (defaultOpenIds ?? [])
      )
  );

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className={`flex w-full flex-col gap-3 ${className}`}>
      {items.map((item) => {
        const open = openIds.has(item.id);
        const triggerId = `${uid}-${item.id}-trigger`;
        const contentId = `${uid}-${item.id}-content`;

        return (
          <div
            key={item.id}
            className="rounded-xl border border-[#27272b] bg-[#17171b] transition-colors hover:border-[#3f3f46]"
          >
            <button
              type="button"
              id={triggerId}
              aria-expanded={open}
              aria-controls={contentId}
              onClick={() => toggle(item.id)}
              className="flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-left text-sm font-medium text-[#e4e4e7] transition-colors outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-[#ff5229] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101013]"
            >
              {item.title}
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`shrink-0 text-[#6d6d78] transition-transform duration-200 ${
                  open ? "rotate-180 text-[#ff5229]" : ""
                }`}
              />
            </button>
            <div
              id={contentId}
              role="region"
              aria-labelledby={triggerId}
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="px-4 pb-4 text-sm leading-6 text-[#a1a1aa]">
                  {item.content}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

AccordionMultiple.displayName = "AccordionMultiple";
export default AccordionMultiple;
