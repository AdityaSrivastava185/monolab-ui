"use client";

import { useState } from "react";
import type { ReactNode } from "react";

const TABS = [
  { id: "preview", label: "Preview" },
  { id: "code", label: "Code" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/**
 * Preview | Code tabs around a registry component demo.
 * `code` is rendered server-side (shiki + fumadocs CodeBlock with copy).
 */
export default function PreviewTabs({
  preview,
  code,
  title,
}: {
  preview: ReactNode;
  code: ReactNode;
  title: string;
}) {
  const [tab, setTab] = useState<TabId>("preview");

  return (
    <div className="my-6 overflow-hidden rounded-xl border border-[#27272b]">
      <div className="flex items-center justify-between border-b border-[#27272b] bg-[#17171b] px-2">
        <div className="flex" role="tablist" aria-label="Example view">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 py-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#ff5229] ${
                tab === t.id
                  ? "border-b-2 border-[#ff5229] font-medium text-white"
                  : "border-b-2 border-transparent text-[#6d6d78] hover:text-[#e4e4e7]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tab === "code" && (
          <span className="pr-2 font-mono text-xs text-[#6d6d78]">{title}</span>
        )}
      </div>
      {tab === "preview" ? (
        <div className="flex justify-center bg-[#101013] p-6">
          {preview}
        </div>
      ) : (
        <div className="bg-[#101013] [&>figure]:my-0 [&>figure]:rounded-none [&>figure]:border-0">
          {code}
        </div>
      )}
    </div>
  );
}
