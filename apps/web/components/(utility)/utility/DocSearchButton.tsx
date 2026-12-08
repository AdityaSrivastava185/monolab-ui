
'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { DocsSearch } from './DocsSearch';

export default function DocsSearchButton() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="flex items-center gap-3 rounded-xl border border-surface-dark bg-brand-gray-darker/30 px-3 py-2 text-sm text-foreground/50 transition-colors hover:border-brand-gray-light/40 hover:text-foreground"
            >
                <Search size={16} />

                <span>Search documentation...</span>

                <kbd className="ml-4 rounded border border-surface-dark px-1.5 py-0.5 text-xs">
                    ⌘ K
                </kbd>
            </button>

            <DocsSearch
                open={open}
                onOpenChange={setOpen}
            />
        </>
    );
}
