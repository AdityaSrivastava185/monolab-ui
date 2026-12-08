import type { CSSProperties } from 'react';
import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import Header from '@/components/Header/Header';
import { GitBranch, Star } from 'lucide-react';
import Link from 'next/link';
import DocsSearchButton from '@/components/(utility)/utility/DocSearchButton';
import DocsHeader from '@/components/(utility)/utility/DocsHeader';
import HeaderHeightSync from './header-height-sync';

// Fallback offset for the sticky header (nav row + search row + border) used
// before hydration; header-height-sync keeps the real value in sync.
const DOCS_HEADER_FALLBACK_HEIGHT = 119;

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <div
      style={
        {
          '--fd-banner-height': `${DOCS_HEADER_FALLBACK_HEIGHT}px`,
        } as CSSProperties
      }
    >
      <HeaderHeightSync headerId="docs-header" />
      <header
        id="docs-header"
        className="w-full border-b border-brand-gray-darker sticky top-0 z-50 bg-background"
      >
        <div className="mx-auto flex h-[64px] w-full max-w-[1440px] items-center justify-between border-b border-surface-dark">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-2xl font-semibold tracking-tight text-foreground ">
              MonoLab UI Docs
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
              <GitBranch size={16} /> Star monolabui on github/<Star size={16} />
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
        <div className='max-w-[1440px] mx-auto py-2 flex justify-end'>
          <DocsSearchButton />
        </div>
      </header>

      <div className='max-w-[1470px] mx-auto'>
        <DocsLayout
          tree={source.getPageTree()}
          {...baseOptions()}
          searchToggle={{
            enabled: false,
          }}
          themeSwitch={{
            enabled: false,
          }}
          // nav={{
          //   component: <DocsHeader/>
          // }}
          >
          {children}
        </DocsLayout>
      </div>
    </div>
  );
}
