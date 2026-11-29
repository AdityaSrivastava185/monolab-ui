
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Github, Search } from "lucide-react";
import docsNav, { type DocsNavItem } from "@/config/docs-nav";

export { default as docsNavConfig } from "@/config/docs-nav";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const isActive = (item: DocsNavItem, pathname: string) => {
  if (item.href && pathname === item.href) return true;

  return (
    item.children?.some(
      (child) => child.href && pathname === child.href
    ) ?? false
  );
};

function ItemWithChildren({
  item,
  pathname,
}: {
  item: DocsNavItem;
  pathname: string;
}) {
  const active = isActive(item, pathname);
  const [expanded, setExpanded] = useState(active);

  return (
    <div>
      <div className="flex items-center">
        <Link
          href={item.href ?? "#"}
          className={`flex flex-1 items-center gap-3 rounded-lg px-2 py-2 text-sm transition-colors duration-200 ${
            active
              ? "bg-brand-gray-dark text-foreground"
              : "text-brand-gray-light hover:bg-brand-gray-dark hover:text-foreground"
          } ${FOCUS_RING}`}
        >
          {item.icon ? (
            <item.icon
              size={16}
              className={
                active ? "text-brand-orange" : "text-brand-gray-light"
              }
            />
          ) : null}

          {item.title}
        </Link>

        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          aria-label={`${expanded ? "Collapse" : "Expand"} ${item.title}`}
          className={`rounded-md p-1 text-brand-gray-light transition-colors hover:text-foreground ${FOCUS_RING}`}
        >
          <ChevronRight
            size={14}
            className={`transition-transform duration-200 ${
              expanded ? "rotate-90" : ""
            }`}
          />
        </button>
      </div>

      {expanded && (
        <div className="ml-7 flex flex-col border-l border-brand-gray-darker pl-2">
          {item.children?.map((child) => {
            const childActive =
              child.href !== undefined && pathname === child.href;

            return (
              <Link
                key={child.title}
                href={child.href ?? "#"}
                className={`rounded-lg px-2 py-1.5 text-sm transition-colors duration-200 ${
                  childActive
                    ? "bg-brand-gray-dark text-brand-orange"
                    : "text-brand-gray-light hover:bg-brand-gray-dark hover:text-foreground"
                } ${FOCUS_RING}`}
              >
                {child.title}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

const DocsSidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-[270px] shrink-0 flex-col border-r border-background bg-[#17171b]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4">
        <div className="flex items-center gap-2.5">
          <span className="text-lg text-foreground">
            MonoLab UI
          </span>
        </div>

        <button
          type="button"
          aria-label="Search docs"
          className={`rounded-md p-1.5 text-brand-gray-light transition-colors hover:bg-brand-gray-dark hover:text-foreground ${FOCUS_RING}`}
        >
          <Search size={16} />
        </button>
      </div>

      {/* Navigation */}
      <nav
        aria-label="Docs"
        className="flex-1 overflow-y-auto px-3 py-4"
      >
        {docsNav.map((group, groupIndex) => (
          <div key={group.title}>
            <p
              className={`px-2 pb-2 text-sm tracking-wider text-brand-gray-light ${
                groupIndex === 0 ? "pt-2" : "pt-6"
              }`}
            >
              {group.title}
            </p>

            <div className="flex flex-col gap-0.5">
              {group.items.map((item) =>
                item.children ? (
                  <ItemWithChildren
                    key={item.title}
                    item={item}
                    pathname={pathname}
                  />
                ) : (
                  <Link
                    key={item.title}
                    href={item.href ?? "#"}
                    {...(item.href?.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className={`flex items-center gap-3 rounded-lg px-2 py-1 text-[15px] transition-colors duration-200 font-sans ${
                      isActive(item, pathname)
                        ? "bg-brand-gray-dark text-foreground "
                        : "text-foreground hover:bg-brand-gray-light/20 hover:text-foreground"
                    } ${FOCUS_RING}`}
                  >
                    {item.icon ? (
                      <item.icon
                        size={16}
                        className={
                          isActive(item, pathname)
                            ? "text-foreground"
                            : "text-foreground"
                        }
                      />
                    ) : null}

                    {item.title}
                  </Link>
                )
              )}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-brand-gray-darker px-4 py-4">
        <Link
          href="https://github.com/AdityaSrivastava185/monolab-ui"
          target="_blank"
          rel="noreferrer"
          className={`flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-brand-gray-light transition-colors hover:bg-brand-gray-dark hover:text-foreground ${FOCUS_RING}`}
        >
          <Github size={16} className="shrink-0" />
          View source
        </Link>
      </div>
    </aside>
  );
};

export default DocsSidebar;
