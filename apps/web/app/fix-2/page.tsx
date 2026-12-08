"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItemData {
    id: string;
    title: string;
    content: React.ReactNode;
}

export interface AccordionProps {
    /** Accordion sections. Falls back to the built-in FAQ items below. */
    items?: AccordionItemData[];
    /** Id of the item open on mount. Defaults to the first item. */
    defaultOpenId?: string | null;
    className?: string;
}

const DEFAULT_ITEMS: AccordionItemData[] = [
    {
        id: "create-account",
        title: "How do I create an account?",
        content:
            'Click the "Sign Up" button in the top right corner and follow the registration process.',
    },
    {
        id: "forgot-password",
        title: "I forgot my password. What should I do?",
        content:
            'Click on "Forgot Password" on the login page and follow the instructions sent to your email.',
    },
    {
        id: "update-profile",
        title: "How do I update my profile information?",
        content:
            'Go to "My Account" settings and select "Edit Profile" to make changes.',
    },
];

/**
 * Basic accordion — one section open at a time.
 * Standalone by design: paste this file anywhere and it works.
 */
export function Accordion({
    items = DEFAULT_ITEMS,
    defaultOpenId,
    className = "",
}: AccordionProps) {
    const uid = React.useId();
    const [openId, setOpenId] = React.useState<string | null>(
        defaultOpenId === undefined ? (items[0]?.id ?? null) : defaultOpenId
    );

    return (
        <div className="container inner-container">
            <div className={`flex w-full max-w-xl mx-auto flex-col gap-3 ${className}`}>
                {items.map((item) => {
                    const open = item.id === openId;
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
                                onClick={() => setOpenId(open ? null : item.id)}
                                className="flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3.5 text-left text-sm font-medium text-[#e4e4e7] transition-colors outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-[#ff5229] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101013]"
                            >
                                {item.title}
                                <ChevronDown
                                    size={16}
                                    aria-hidden="true"
                                    className={`shrink-0 text-[#6d6d78] transition-transform duration-200 ${open ? "rotate-180 text-[#ff5229]" : ""
                                        }`}
                                />
                            </button>
                            <div
                                id={contentId}
                                role="region"
                                aria-labelledby={triggerId}
                                className={`grid transition-[grid-template-rows] duration-200 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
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
        </div>
    );
}

Accordion.displayName = "Accordion";
export default Accordion;
