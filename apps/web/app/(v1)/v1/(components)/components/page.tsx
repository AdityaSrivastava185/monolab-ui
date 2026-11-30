import fs from "node:fs/promises";
import path from "node:path";
import React from "react";
import DocsSidebar from "@/components/(utility)/utility/ui/docs-sidebar";
import TableOfContents from "@/components/(utility)/utility/ui/table-of-contents";
import CopyPageButton from "@/components/(utility)/utility/ui/copy-page-button";
import Introduction from "@/content/docs/introduction.mdx";

// The docs group this page belongs to — rendered as the kicker above the h1.
const PAGE_GROUP = "Get Started";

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
    <div className="flex min-h-screen bg-background w-full max-w-[1472px] mx-auto">
      <DocsSidebar />
      {/* TODO: mount the mobile docs drawer here (renders below lg) */}
      <main id="docs-content" className="min-w-0 flex-1">
        <div className="mx-auto max-w-3xl py-12">
          <div className="flex items-start justify-between gap-6">
            <p className="pt-2 font-inter">
              {PAGE_GROUP}
            </p>
            {source !== null ? <CopyPageButton text={source} /> : null}
          </div>

          <div className="font-inter">
            <Introduction />
          </div>
        </div>
      </main>

      <TableOfContents />
    </div>
  );
};

export default page;
