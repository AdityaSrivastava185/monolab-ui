// Adding a component to the registry should automatically add it to the COMPONENTS group.

import type { LucideIcon } from "lucide-react";
import { Blocks, BookOpenText, Component, GalleryVerticalEnd, Github, GlobeLock, PackagePlus, SwatchBook } from "lucide-react";
import { registry } from "@/registry/registry";

export type DocsNavItem = {
  title: string;
  href?: string;
  icon?: LucideIcon;
  children?: DocsNavItem[];
};

export type DocsNavGroup = {
  title: string;
  items: DocsNavItem[];
};

const docsNav: DocsNavGroup[] = [
  {
    title: "Get Started",
    items: [
      // Icons are reserved for top-level misc items (e.g. GitHub) — plain text here.
      { title: "Introduction", href: "/v1/components", icon: BookOpenText },
      { title: "Installation", href: "/docs/installation" , icon: PackagePlus},
      { title: "Theming", href: "/docs/theming", icon: SwatchBook },
      { title: "Globals CSS", href: "/docs", icon: GlobeLock },
      { title: "How to use", href: "/docs/installation" , icon: GalleryVerticalEnd },
      { title: "Blocks", href: "/docs/theming", icon: Blocks },
    ],
  },
  {
    title: "Components",
    items: Object.values(registry).map((entry) => ({
      title: entry.title,
      href: `/v1/components/${entry.slug}`,
      icon: Component,
    })),
  },
  {
    title: "Resorces",
    items: [
      {
        title: "GitHub",
        href: "https://github.com/AdityaSrivastava185/monolab-ui",
        icon: Github,
      },
    ],
  },
];

export default docsNav;
