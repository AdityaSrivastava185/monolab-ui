// Adding a component to the registry should automatically add it to the COMPONENTS group.

import type { LucideIcon } from "lucide-react";
import { BookOpen, Component, Download, Github, Palette } from "lucide-react";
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
      { title: "Introduction", href: "/v1/components", icon: BookOpen },
      { title: "Installation", href: "/docs/installation", icon: Download },
      { title: "Theming", href: "/docs/theming", icon: Palette },
      { title: "Globals", href: "/docs", icon: BookOpen },
      { title: "Managed Agents", href: "/docs/installation", icon: Download },
      { title: "Blocks", href: "/docs/theming", icon: Palette },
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
