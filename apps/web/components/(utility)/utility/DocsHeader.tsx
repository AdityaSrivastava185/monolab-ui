import Link from 'next/link';
import { GitBranch, Star } from 'lucide-react';
import DocsSearchButton from '@/components/(utility)/utility/DocSearchButton';

export default function DocsHeader() {
  return (
    <header className="w-full border-b border-brand-gray-darker bg-background">
      <div className="mx-auto flex h-[64px] w-full max-w-[1440px] items-center justify-between border-b border-surface-dark">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            MonoLab UI
          </Link>

          <span className="pl-3 text-lg text-foreground/50">
            v2
          </span>
        </div>

        <div className="flex h-full items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-xl px-3 py-2 text-foreground/50 transition-colors hover:text-foreground sm:flex"
          >
            <GitBranch size={16} />
            Start monolab on github/
            <Star size={16} />
          </Link>

          <Link
            href="/contact"
            className="hidden items-center rounded-xl bg-brand-gray-darker/50 px-3 py-2 text-foreground transition-colors hover:text-foreground sm:flex"
          >
            Get in touch
          </Link>

          <Link
            href="/contact"
            className="hidden items-center rounded-xl bg-brand-gray-darker/50 px-3 py-2 text-foreground transition-colors hover:text-foreground sm:flex"
          >
            Blocks
          </Link>

          <Link
            href="/v1/components"
            className="flex items-center gap-2 rounded-xl border-x border-surface-dark bg-primary px-3 py-2 font-medium text-foreground transition-colors hover:bg-primary/90"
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

      <div className="mx-auto flex h-[52px] max-w-[1440px] items-center justify-end">
        <DocsSearchButton />
      </div>
    </header>
  );
}