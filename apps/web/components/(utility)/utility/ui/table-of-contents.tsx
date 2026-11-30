"use client";

import React, { useEffect, useState } from "react";
import { List } from "lucide-react";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/* Slugify heading text — ids are assigned client-side (no rehype-slug dep). */
const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

/* "On this page" TOC: headings are read from the rendered MDX (#docs-content),
   scrollspy via IntersectionObserver. Rail: 1px hairline; the active item gets
   a 2px brand-orange segment overlaying it. */
export default function TableOfContents() {
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const content = document.getElementById("docs-content");
    if (!content) return;

    const headings = Array.from(
      content.querySelectorAll("h2, h3")
    ) as HTMLHeadingElement[];
    if (headings.length === 0) return;

    const tocItems = headings.map((heading) => {
      if (!heading.id) heading.id = slugify(heading.textContent ?? "");
      heading.style.scrollMarginTop = "6rem";
      return {
        id: heading.id,
        text: heading.textContent ?? "",
        level: heading.tagName === "H2" ? (2 as const) : (3 as const),
      };
    });
    setItems(tocItems);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const first = visible[0];
        if (first) setActiveId(first.target.id);
      },
      // active band: the top quarter of the viewport
      { rootMargin: "0px 0px -75% 0px", threshold: 0 }
    );
    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const heading = document.getElementById(id);
    if (!heading) return;
    heading.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
  };

  return (
    <div className="hidden w-64 shrink-0 xl:block">
      <div className="sticky top-0 h-screen overflow-y-auto border-l border-brand-gray-darker py-12 pl-8 pr-6">
        <div className="flex items-center gap-2">
          <List size={16} className="text-foreground" />
          <p className="text-sm font-medium text-foreground">On this page</p>
        </div>

        <nav aria-label="On this page" className="mt-4 border-l border-brand-gray-darker">
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo(item.id);
                }}
                className={`relative block py-1 pr-2 text-sm transition-colors ${
                  item.level === 3 ? "pl-7" : "pl-4"
                } ${
                  active
                    ? "text-foreground"
                    : "text-foreground/50 hover:text-foreground"
                } ${FOCUS_RING}`}
              >
                {active ? (
                  <span
                    aria-hidden
                    className="absolute -left-px top-0 h-full w-0.5 bg-brand-orange"
                  />
                ) : null}
                {item.text}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
