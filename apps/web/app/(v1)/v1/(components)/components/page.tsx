import fs from "node:fs/promises";
import path from "node:path";
import React from "react";
import DocsSidebar from "@/components/(utility)/utility/ui/docs-sidebar";
import TableOfContents from "@/components/(utility)/utility/ui/table-of-contents";
import CopyPageButton from "@/components/(utility)/utility/ui/copy-page-button";
import Introduction from "@/content/docs/introduction.mdx";
import Link from "next/link";
import { GitBranch, Star } from "lucide-react";

// The docs group this page belongs to — rendered as the kicker above the h1.
const PAGE_GROUP = "Get Started";


const navItemClass = "px-2 py-3 md:px-5 md:py-3";

const page = async () => {
  // Read the raw markdown source at build/request time for the "Copy page" button.
  let source: string | null = null;
  try {
    source = await fs.readFile(
      path.join(process.cwd(), "content", "docs", "introduction.mdx"),
      "utf8"
    );
  } catch {
    source = null;
  }

  return (

    <div className="min-h-screen w-full bg-background">
      <header className="w-full border-b border-surface-dark">
        <div className="mx-auto flex h-[64px] w-full max-w-[1472px] items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-lg font-semibold tracking-tight text-foreground">
              MonoLab UI
            </Link>
            <span className="pl-3 text-lg text-foreground/50">
              v2
            </span>
          </div>
          <div className="flex h-full items-center gap-3">
            <Link
              href="/contact"
              className="hidden items-center px-3 py-2 rounded-xl text-foreground/50 transition-colors hover:text-foreground sm:flex gap-2"
            >
              <GitBranch size={16} /> Start monolab on github/<Star size={16} />
            </Link>
            <Link
              href="/contact"
              className="hidden items-center px-3 py-2 rounded-xl text-foreground bg-brand-gray-darker/50 transition-colors hover:text-foreground sm:flex"
            >
              Get in touch
            </Link>

            <Link
              href="/contact"
              className="hidden items-center px-3 py-2 rounded-xl text-foreground bg-brand-gray-darker/50 transition-colors hover:text-foreground sm:flex"
            >
              Blocks
            </Link>

            <Link
              href="/v1/components"
              className="flex items-center gap-2 border-x border-surface-dark bg-primary px-3 py-2 font-medium text-foreground transition-colors hover:bg-primary/90 rounded-xl"
            >
              Start building
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 17 5-5-5-5" />
                <path d="m13 17 5-5-5-5" />
              </svg>
            </Link>
          </div>
        </div>
      </header>

      {/* Documentation Layout */}
      <div className="mx-auto flex w-full max-w-[1472px]">
        <DocsSidebar />

        {/* TODO: mount the mobile docs drawer here (renders below lg) */}

        <main id="docs-content" className="min-w-0 flex-1">
          <div className="mx-auto max-w-3xl py-12">
            <div className="flex items-start justify-between gap-6">
              <p className="pt-2 font-inter">
                {PAGE_GROUP}
              </p>

              {/* {source !== null ? (
                <CopyPageButton text={source} />
              ) : null} */}
            </div>

            <div className="font-inter">
              <Introduction />
            </div>
          </div>
        </main>

        <TableOfContents />
      </div>
    </div>

  );
};

export default page;
